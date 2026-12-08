// Run: swift -module-cache-path /tmp/presentations-swift-cache scripts/check-historical-pdf.swift path/to/release.pdf
import Foundation
import PDFKit
import CoreGraphics

func require(_ condition: Bool, _ message: String) {
    if !condition { fputs(message + "\n", stderr); exit(1) }
}
require(CommandLine.arguments.count == 2, "Supply the historical talk PDF path.")
let url = URL(fileURLWithPath: CommandLine.arguments[1])
guard let doc = PDFDocument(url: url), let cg = CGPDFDocument(url as CFURL) else {
    fputs("Cannot open release PDF.\n", stderr); exit(1)
}
require(doc.pageCount == 42, "Expected 42 pages.")
require(doc.page(at: 0)!.string?.contains("Auto-gloss") == true, "Incorrect cover.")
require(doc.page(at: 0)!.string?.contains("8 DECEMBER 2026") == true, "Incorrect cover date.")
require(doc.page(at: 0)!.string?.contains("PhD candidate in Linguistics") == true, "Cover credentials missing.")
var links = 0
func checkFont(_ font: CGPDFDictionaryRef) {
    var descriptor: CGPDFDictionaryRef?
    if CGPDFDictionaryGetDictionary(font, "FontDescriptor", &descriptor), let descriptor {
        let embedded = ["FontFile", "FontFile2", "FontFile3"].contains { key in
            var stream: CGPDFStreamRef?
            return CGPDFDictionaryGetStream(descriptor, key, &stream)
        }
        var name: UnsafePointer<CChar>?
        var subtype: UnsafePointer<CChar>?
        CGPDFDictionaryGetName(descriptor, "FontName", &name)
        CGPDFDictionaryGetName(font, "Subtype", &subtype)
        var charProcs: CGPDFDictionaryRef?
        let type3Embedded = subtype.map {String(cString:$0)} == "Type3" && CGPDFDictionaryGetDictionary(font, "CharProcs", &charProcs) && charProcs.map {CGPDFDictionaryGetCount($0) > 0} == true
        require(embedded || type3Embedded, "A PDF font descriptor lacks an embedded font: \(name.map {String(cString:$0)} ?? "unknown"), \(subtype.map {String(cString:$0)} ?? "unknown").")
    }
    var descendants: CGPDFArrayRef?
    if CGPDFDictionaryGetArray(font, "DescendantFonts", &descendants), let descendants {
        for i in 0..<CGPDFArrayGetCount(descendants) {
            var child: CGPDFDictionaryRef?
            if CGPDFArrayGetDictionary(descendants, i, &child), let child { checkFont(child) }
        }
    }
}
for i in 0..<doc.pageCount {
    let page = doc.page(at: i)!
    let text = page.string ?? ""
    require(text.count > 30, "Page \(i + 1) lacks expected text.")
    for error in ["An error occurred", "Internal Server Error", "Failed to fetch dynamically imported module"] {
        require(!text.contains(error), "Page \(i + 1) contains an export error.")
    }
    for annotation in page.annotations {
        if annotation.url != nil {
            links += 1
        }
    }
    var resources: CGPDFDictionaryRef?
    var fonts: CGPDFDictionaryRef?
    if CGPDFDictionaryGetDictionary(cg.page(at: i + 1)!.dictionary!, "Resources", &resources), let resources,
       CGPDFDictionaryGetDictionary(resources, "Font", &fonts), let fonts {
        CGPDFDictionaryApplyFunction(fonts, { _, obj, _ in
            var font: CGPDFDictionaryRef?
            if CGPDFObjectGetValue(obj, .dictionary, &font), let font { checkFont(font) }
        }, nil)
    }
}
require(doc.page(at: 16)!.string?.contains("orébe") == true, "Executable dative example missing.")
require(doc.page(at: 38)!.string?.contains("encoded daily-food request") == true, "Diagram backup missing.")
print("42 readable pages; correct title/date; embedded fonts checked; \(links) links; no export-error pages.")
