# Historical talk revised against the supplied brief

3 December 2026. This review supersedes the earlier route and the earlier statement that Claire's correspondence was unavailable. It is an editorial assessment and modeled delivery exercise, not audience testing or an oral rehearsal.

## What changed in the brief

The user supplied Claire's direct email: **9:30 a.m., 8 December, 37 Hillhouse G-08; approximately 45 minutes plus discussion; departmental visitors invited; corpus building and documentation are prominent interests alongside computation and evidence**. That direct timing supersedes the attachment's 9:25. The attachment's proposed narrative—present uses, surviving record, accessible resources, a worked passage, and evaluation—is the user's planning synthesis, not a verbatim instruction attributed to Claire.

The prior deck had improved visually but still led too quickly into three grammatical cases. It treated corpus access largely as infrastructure after the analyses. The revision gives access and documentary work a central argument while retaining grammatical depth as optional discussion material.

## Editorial decisions

- Begin with distinct present language projects and the practical reasons to consult historical sources. Reuse the attributed UnB Toré teaching image and dictionary capture; do not infer adoption, community approval, or learning outcomes.
- Follow **one Araújo prayer page** through location, diplomatic reading, normalization, a real corpus record, lookup, analysis, and output. The father vocative is the main computational case. A visitor can inspect its rule-domain problem without knowing Python.
- Describe the searchable corpus accurately: the builder renders authored expressions and links lexical attestations to those records. This is not a full independent diplomatic transcription of the book. The manuscript's transcription and source image must remain distinct evidence.
- Show selected actual fields from local record `araujo_catecismo_1686:0004`. Its stored workflow status is not turned into an independent linguistic review claim.
- Move nominalization, participant identity, formalism comparison, and detailed annotations to optional slides. The main talk has **22 core slides, including references; ten optional slides; 32 total**.
- Correct the Studio-image identity. The archived captures show **unit 0067, eporapiti umẽ, p. 5 / scan p. 41**, not the prayer opening. They are an optional, explicitly separate authoring example. The current browser application was not inspected in this subtask.
- Retain the submitted November inventory and the recorded 1 December 42-expression replay as dated evidence. Integration's successful 3 December two-expression rerun is a separate narrow check.

## Source evidence inspected

Mandatory agent docs and the supplied attachment were read. Targeted reads then covered the previous historical deck/guide; UnB's relevant language-history/retomada material; the local manuscript's `01-problem.tex`, `02-sources.tex`, `04-framework.tex`, `06-workflow.tex`, `08-programme.tex`, and include order; the current corpus README, source-authoring guide, Araújo expression source and JSONL record; dictionary builders; corpus frontend search/attestation paths; and Studio's README. Existing source audits supplied previously read bibliography. No new external scholarship is claimed as read.

Key code evidence: `dictionary/build_rendered_corpus.py` derives corpus lines from historic expressions; `frontend/src/App.jsx` exposes lexical/attested-form search and follows entries to corpus records. Code inspection establishes the implementation path, not successful deployment or a measured user task. No live search result count was invented.

## Delivery simulations

| Scenario | Modeled response | Conclusion |
|---|---|---|
| Standard departmental talk | 2,520 seconds of content + 180 reserve = 45 minutes | One source thread receives enough time; optional cases stay outside the scheduled core. |
| 30-minute slot | 1,620 seconds + 180 reserve = 30 minutes | Preserve present use, documentary scope, source-to-record-to-analysis sequence, and evaluation. |
| Two early interruptions total five minutes | Omit slides 4, 15, 19: 90 + 120 + 90 = 300 seconds | Keep the actual record, normalization distinction, rule-domain counterexample, and limits. |
| Audience unfamiliar with programming | Explain possession/address and the *abá* counterexample before the code | The substantive question does not depend on reading Python. |
| Documentarian challenges transcription status | Explain rendered searchable text versus diplomatic reading | The talk now exposes the dependency instead of implying independent evidence. |
| Lookup or runtime unavailable | Return within 20 seconds to the real stored record/source crop or explicitly dated output | The demo substitutes for planned explanation; failure adds no new segment. |
| Request for the authoring interface | Use optional slide 28 with its exact, different source identity | Avoid falsely presenting a prohibition screenshot as the prayer workflow. |

These are reasoned scenarios, not test participants' responses. The 42-minute estimate still needs an aloud rehearsal; slides 7–10 require enough time for the audience to inspect the record layers.

## Routes for integration

Full: slides **1–22**, seconds **[60,120,120,90,120,120,150,120,120,150,120,150,150,150,120,120,120,90,90,120,120,0]**; reserve **180**. Total content **2,520**, total route **2,700** seconds.

Short: slides **[1,2,3,5,6,7,8,9,10,12,13,14,17,18,20,21]**, seconds **[45,90,90,90,90,135,105,105,135,120,120,120,120,75,90,90]**; reserve **180**. Total content **1,620**, total route **1,800** seconds.

Protected evidence: **7, 8, 9, 10, 12, 13, 14, 17, 18**. Slide 9 retains the full source-unit surface even when slide 15 is omitted. Do not append optional slides automatically.

## Validation and remaining work

This subtask edited only the historical deck, its presenter guide, and this review. It did not change CSS, shared route data, generated exports, sibling repositories, or branch state. Build, parser, route, and DOM verification are assigned to integration; no browser or screenshot was used here. Integration's fresh two-expression report was inspected and its limited scope recorded accurately.

Remaining delivery checks: rehearse aloud; rehearse the intended deployed/local **rub** lookup; confirm which interface version will be used if a Studio demonstration is requested; regenerate requested deliverables after final source/layout acceptance. There is no remaining uncertainty about Claire's supplied start time or broad requested focus.

## Integration cross-review

A second source review confirmed the prayer record and Studio example identity, but found a missing UI-to-metadata distinction: the explorer displays zero-based expression-index identifiers; the stored ground-truth record uses another identifier. The frontend does not provide the page/section fields or a direct link to the exact stored record/facsimile shown in the talk. Slide 10 and its guide now explicitly return to the separately prepared record and scan. This makes the resource’s present capabilities, and a useful future documentation improvement, visible without claiming an integrated interface that was not observed.

Integration subsequently verified one deployed lookup on 3 December: search `rub`, find `uba` / `pai`, expand its attestations, and locate `oré rub ybakype tekoar imoetepyramo nde rera toîkó`. The displayed expression ID was `araujo_catecismo_1686:3`; annotations were visible and that attestation contained no source link. This is a bounded public-browser observation, distinct from the stored record `:0004` and from source adjudication. The temporary report is `/tmp/december-live-lookup-20261203.json`; no screenshot was taken.
