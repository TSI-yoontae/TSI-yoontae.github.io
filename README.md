# Time Series Intelligence Lab

Public website for TSI Lab, Pusan National University: https://tsi-yoontae.github.io/

## Editing and publishing

1. Install Node.js, then run `npm ci`.
2. Edit the source files listed below.
3. Run `npm run build`. This creates the production bundle, updates asset versions and writes the sharing metadata for `index.html` and `lab.html`.
4. Commit the source changes **and** the generated `site.bundle.js`, `index.html` and `lab.html`. GitHub Pages serves these files directly.

Use `npm run dev` to build and start a local preview at http://127.0.0.1:8765. After editing, run `npm run build` in another terminal and reload the preview.

## Sharing the lab website

- [English link preview](https://tsi-yoontae.github.io/) and [Korean link preview](https://tsi-yoontae.github.io/lab.html) serve the same site. The Korean entry also highlights a point along the homepage signal once for four seconds, respecting reduced-motion settings.
- Edit the two sets of Open Graph and social card text in `build.mjs`. Each URL has its own static metadata and the main site remains canonical. Both use a 1200 × 600 PNG with a content hash in its URL. [Kakao's URL preview checklist](https://devtalk.kakao.com/t/scrap-url/116202) specifies a 2:1 image and JPEG or PNG. [Refresh a cached preview](https://developers.kakao.com/tool/debugger/sharing) after changing the metadata.
- The [animated GIF](https://tsi-yoontae.github.io/share/tsi-lab-signal.gif) is for sending as a separate file. A normal page visit does not download the animation.
- To regenerate the artwork, use Chrome and Node.js with `npm install --no-save playwright-core@1.66.0 sharp@0.35.6`. Run `node tools/render-share.cjs` followed by `npm run build`. The optional renderer uses the local fonts and calculates each frame of the waveform. Commit the new files in `share/` together with the generated HTML.

## Where content lives

- `js/data.js`: publications, working papers, and member information.
- `js/home-news.js`: lab announcements and external news coverage.
- `js/tabs/Publications.js`: shared author, affiliation, and venue rendering for Publications and Year in Review.
- `js/tabs/Project.js` supplies the project records shared by Projects and Year in Review. Use `titleEn` and `organizationEn` for English translations and `projectRolesEn` for role names. List the corresponding entries from `projectInstitutions` in the `institutions` array. Linked logos can appear with or without an amount. Translations, institution names and optional `keywords` are searchable.
- `js/tabs/Home.js`: research directions and selected papers, including seminar links.
- `js/tabs/Teaching.js` keeps courses and PDF links in `labCourses`. Industry training and guest lectures belong in `teachingEngagements`. All entries have a stable ID for `#teaching?focus=...` search links and an icon in `teaching/`. Only courses with PDFs display a materials disclosure.
- `js/tabs/ForStudents.js`: student section navigation, books, and research resources.
- `js/tabs/Vacant.js`: admission policies and English/Korean profile copy.
- `js/tabs/YearInReview.js`: annual views derived from the shared records.
- `js/tabs/Members.js` displays the PI's positions and awards using separate arrays in `js/data.js`.
- `js/Search.js` and `search.css` implement site search. Press `/` to search and Escape to close.
- `js/Signal.js` draws the illustrative time series on the home page. It does not represent market data.
- `js/shared.js` and `js/main.js` contain shared components and navigation. The styles in `design.css` follow the base rules in `styles.css` and `concept-sections.css`. Font licenses are in `fonts/`.

## Research area links

The home cards and the Publications selector share the IDs in `researchDirections` in `js/tabs/Home.js`. Set `researchAreas` on each record in `js/data.js` after reviewing the paper. Use multiple IDs for overlapping areas and an empty array for work outside the listed areas. Assign these directly on the records because several submissions share the display ID `[S]`. All records remain in the unfiltered archive.

| Area | Scope |
| --- | --- |
| [AI in Finance](https://tsi-yoontae.github.io/#publications?area=finance) | `finance` covers financial applications of ML, forecasting, evaluation and decision methods, including household finance, trading, risk and insurance. A general time series method alone is insufficient. |
| [Market Intelligence](https://tsi-yoontae.github.io/#publications?area=market) | `market` covers market microstructure, including [order book dynamics](https://arxiv.org/abs/2610.16151), [execution costs](https://doi.org/10.1145/3858063.3858813) and [liquidity discovery](https://arxiv.org/abs/2605.21409). |
| [AI Agents](https://tsi-yoontae.github.io/#publications?area=agents) | `agents` covers [agent teams](https://doi.org/10.1145/3858063.3858812) and [agent evaluation](https://arxiv.org/html/2602.14233v1#S3.SS5). Using language model embeddings alone does not imply agent research. |
| [DL Methods & Applications](https://tsi-yoontae.github.io/#publications?area=dl) | `dl` covers graph and tabular learning, time series understanding, and scientific applications such as sensing and geomagnetic forecasting. |

The area selector works alongside the existing title, author, type and year filters. Links using `?q=` still perform text searches. Check every updated record in its assigned areas and verify that Reset restores the full list.

## Funding and partner logos

The files in `funders/` are local copies of the institutions' artwork. Each logo links to its institution or program. The Global Data Leader Training Program lists NUS as a collaborator and NRF as the funder. Only show a currency label when the amount is known.

- [Korea Exchange](https://info.krx.co.kr/contents/KRX/01/01050000/KRX01050000.jsp?pageCount=1) · [Korean web link banner](https://info.krx.co.kr/contents/KRX/01/01050000/KRX01050000_06.gif)
- [Pusan National University](https://www.pusan.ac.kr/kor/CMS/Contents/Contents.do?mCode=MN154) · `signature04.png` from the [PNG set](https://www.pusan.ac.kr/kor/ajx_json/UploadMgr/downloadRun.do?qcode=Q29tbW9uRmlsZSwzODgzNTIsWQ==)
- [National Research Foundation of Korea](https://www.nrf.re.kr/) · [header logo](https://www.nrf.re.kr/resources/img/common/header/logo.svg)
- [Korea Money and Finance Association](https://kmfa.or.kr/) · [header logo](https://kmfa.or.kr/pub/assets/img/logo.png)
- [National University of Singapore](https://nus.edu.sg/) · [horizontal signature](https://www.comp.nus.edu.sg/~gilbert/nus_logo.jpeg)
- [BK21 FOUR](https://bk21four.nrf.re.kr/) · [program logo](https://bk21four.nrf.re.kr/image/logo.png)
- [Ministry of Science and ICT](https://www.msit.go.kr/) · [Korean signature](https://www.msit.go.kr/images/user/sub/dm_mi_horizontal_kr_big.svg)

## Teaching icons

Optimization, foundation models and financial applications use original subject illustrations. The guest lecture uses a drawing of Oxford's Radcliffe Camera. Python Programming uses the [Python Software Foundation's standalone logo](https://www.python.org/community/logos/). HINT uses the [Hyundai symbol](https://www.hyundaiusa.com/content/dam/hyundai/us/com/image/general/icons/navigation/hyundai-logo.svg). The icons are decorative because the adjacent text identifies each subject and institution.

## Publication icons

Save web-sized artwork in `venues/`. The `publicationIcons` map in `js/tabs/Publications.js` matches the portion of a venue before the first middle dot. It first looks for the specific edition and then tries the undated name. The paper body supplies the accessible venue text. Working papers and unrecognized venues have no icon.

- Conference marks come from [NeurIPS](https://neurips.cc/media/Press/NeurIPS_logo.svg), [ICML](https://icml.cc/media/Press/ICML-logo.svg), [ICLR](https://iclr.cc/static/core/img/ICLR-logo.svg), [ACL 2025](https://2025.aclweb.org/assets/images/logos/acl-logo.png) and [KDD 2024](https://kdd.org/kdd2024/wp-content/uploads/2024/01/kdd24-logo-small.jpeg). The KDD image places the wordmark on the right.
- ICAIF has separate artwork for [2026](https://icaif2026.org/img/logo.svg), [2025](https://icaif25.org/wp-content/uploads/2025/10/cropped-logo.png) and [2023](https://ai-finance.org/wp-content/uploads/2023/08/49f54-crop-0-0-803-707-0-icaif-2023-logo-initial-3.png).
- The [AAAI 2025 proceedings](https://aaai.org/proceeding/aaai-39-2025/) use a custom book icon with the conference name and year. See the [AAAI logo policy](https://aaai.org/about-aaai/aaai-logos/).
- Journal covers identify the periodical. The specific issue can differ from the issue containing the paper. The publisher thumbnails are [Expert Systems with Applications](https://secure-ecsd.elsevier.com/covers/80/Tango2/medium/09574174.jpg), [Finance Research Letters](https://secure-ecsd.elsevier.com/covers/80/Tango2/medium/15446123.jpg), [Annals of Operations Research](https://media.springernature.com/w200/springer-static/cover-hires/journal/10479) and [Quantitative Finance](https://www.tandfonline.com/action/showCoverImage?journalCode=rquf20).
- [Communications in Nonlinear Science and Numerical Simulation](https://secure-ecsd.elsevier.com/covers/80/Tango2/medium/10075704.jpg) uses Elsevier's cover for ISSN 1007-5704.
- Issue covers are from [Journal of Applied Physics 139(23)](https://pubs.aip.org/aip/jap/issue/139/23), [The Journal of Portfolio Management 52(2)](https://www.pm-research.com/content/iijpormgmt/52/2.cover.gif) and [Journal of Money & Finance 33(3)](https://kiss.kstudy.com/images/img_front/3279_29587_33_3.jpg).

## Annual review rules

The annual record begins in 2025 and displays years through the current year in Seoul. Conference papers exclude workshops; journals are counted separately. A project is included whenever its period overlaps the selected year, including participating researcher roles. Funding amounts represent the full project period, not an annual total. Organizer roles use the announcement year in the news record and link to the workshop website.

## Publication statistics

Reviewed on 2026-12-13. Keep venue names, paper years and tracks in `venue`. Attach a `metricsKey` for statistics and `presentation: 'Oral'` only when the paper's presentation status is confirmed. The list shows the acceptance rate once in bold, rounded to at most one decimal place. Details shows affiliations, conference rankings and oral selection statistics. The publication index and year filter use the paper's own year. The [publisher record for J5](https://www.sciencedirect.com/science/article/pii/S1544612324005117) dates volume 65 to July 2024.

Prefer the matching venue, track and year. For journals, use a nearby report when that year's figure is unavailable. The percentage beside a journal's name describes the journal overall. Its publication year stays in the paper index. Keep the reporting basis here and in `venueMetrics`. Use `year` for a known measurement year, `period` for a multi-year report and `reportedIn` for a source that omits the measurement period. The list displays **Acceptance Rate 25.7%** on the venue line or on its own line on small screens. Screen readers and tooltips identify averages and approximate rates.

Conference rankings use the consistent label `CORE A*`, with links to the CORE/ICORE database. NeurIPS, ICML, ACL, AAAI, and KDD have verified A* entries. ICAIF has no listed rank; a workshop does not inherit the parent conference's rank or acceptance rate. These conference rankings do not apply to journals.

| Venue / track | Acceptance rate | Evidence |
| --- | --- | --- |
| NeurIPS 2026 main | 25.7% | The [2026 program chairs' report](https://blog.neurips.cc/2026/12/04/reflections-on-the-neurips-2026-main-track-review-process/) lists 7,899 papers from 30,709 valid submissions. |
| ICML 2026 main | 26.6% | [Official fact sheet](https://media.icml.cc/Conferences/ICML2026/ICML2026_Fact_Sheet.pdf): 6,552 / 24,661. |
| ICML 2026 position | 29.0% | [Official ICML announcement](https://www.linkedin.com/posts/icmlconf_decision-notifications-are-being-released-activity-7455685189479055361-PXq3): 215 / 742 reviewed position papers. |
| ICAIF 2026 | 21.1% | The [final main conference list](https://icaif2026.org/accepted-papers/) contains 215 accepted papers from 1,019 submissions. See the submission source below. |
| ICAIF 2025 | 32.4% | [Organizer 6Estates report](https://www.linkedin.com/posts/6estates_icaif2025-aiinfinance-financialai-activity-7402715238133125120-fZu5): 113 / 349; the [official final accepted list](https://icaif25.org/accepted-papers/) contains 113 papers. Compute from the counts rather than the report's rounded 32.3%. |
| ACL 2025 main | 20.3% | [Proceedings front matter, program chairs' preface](https://aclanthology.org/2025.acl-long.0.pdf): 1,699 main-track papers / 8,360 unique ARR submissions. The separate Findings track is excluded. |
| AAAI 2025 | 23.4% | [AAAI's infographic](https://aaai.org/wp-content/uploads/2025/06/Sponsorship-Infographic-v2.pdf): 3,029 / 12,957 reviewed papers. |
| KDD 2024 research | 20.1% | [Firsthand conference report published by the Database Society of Japan](https://dbjapan.dbsj.org/archives/list/dbjapan@dbsj.org/thread/WLM3OFAMFXYZDJZM2ZSEXMHAOUPHNAOH/): 411 / 2,046. |
| ICAIF 2023 | 39.5% | [Japan Digital Design attendee report](https://note.com/japan_d2/n/n6e06bf3a07c2): 79 / 200. The accepted count agrees with the [official list](https://ai-finance.org/icaif-23-accepted-papers/). |
| Communications in Nonlinear Science and Numerical Simulation | About 17% | [Science AI Journal](https://scienceaijournal.com/journals/communications-in-nonlinear-science-and-numerical-simulation-1007-5704) lists an approximate publisher-reported rate without a measurement period. |
| Expert Systems with Applications | 11% | [Manusights](https://manusights.com/blog/expert-systems-with-applications-submission-guide) checked the Elsevier catalog on 2026-10-21. The catalog omits the measurement period. |
| The Journal of Portfolio Management | 11% | [Editorial board member Sébastien Page](https://www.linkedin.com/posts/sebastien-page_a-client-just-asked-me-to-advise-their-research-activity-7188894682649645059-ogN4) reported this figure in April 2024. |
| Finance Research Letters | 28% | [Chung & Lee (2024)](https://doi.org/10.1016/j.jbankfin.2024.107093) use Elsevier Journal Finder. See footnote 17 and Online Appendix Table OA 1 in the [authors' copy](https://www.researchgate.net/publication/365590740_Conservatism_and_Representativeness_Heuristic_in_Peer_Reviews_Evidence_from_the_Finance_Literature_1946-2020). The measurement year is unspecified. |
| Annals of Operations Research | About 16% | [Guest editor Asil Oztekin](https://www.linkedin.com/posts/asil-oztekin-ph-d-82b32210_annals-of-operations-research-activity-7048723099080388609-yu7h) cited this Cabells estimate in 2023. |
| Quantitative Finance | 23% | [Taylor & Francis](https://www.tandfonline.com/action/journalInformation?journalCode=rquf20&show=instructions) reports the share of final decisions in the previous full calendar year, 2025. |
| Journal of Money & Finance | 53% | [KMFA](https://www.kmfa.or.kr/finance/paper_submission_guide.php) lists this three-year average under 2022–2025. The figure uses the National Research Foundation of Korea definition. No annual breakdown is available. |

Oral selection is measured **among all submitted papers**. The [ICAIF 2026 accepted-paper list](https://icaif2026.org/accepted-papers/) identifies 52 oral presentations. General Chair Andrea Maurino reported 1,019 submissions in his post-conference summary, visible in [Sebastian Jaimungal's LinkedIn activity](https://ca.linkedin.com/in/sebastian-jaimungal-0353585) when checked on 2026-11-21. This gives 52 / 1,019 = 5.1%. [Pusan National University](https://www.pnu.ac.kr/eng/CMS/Board/Board.do?board_seq=1512059&mCode=MN108&mode=view) confirms four of the lab's eight papers were selected for oral presentation. Paper links point to the [ACM proceedings](https://doi.org/10.1145/3858063). ICAIF 2025 retains its own 113 / 349 acceptance statistic and 54 / 349 oral statistic.

For a selective oral track, Publications and Year in Review show **Oral Acceptance Rate** in the venue line. Opening Details keeps this rate visible and shows the source or submission counts. The archive uses a matching-year `oral` entry and accepts either `selected` and `submitted` counts or a directly reported `rate`. Without a matching statistic it shows the presentation type alone.

- ICAIF 2026 lists C13, C11, C10 and C7 as [oral presentations](https://icaif2026.org/accepted-papers/). They show 5.1%. C14, C12, C9 and C8 retain the main-conference rate of 21.1%. C5 appears in [ICAIF 2025 poster session 2](https://icaif25.org/poster-session/) and retains 32.4%.
- The [ICAIF 2023 agenda](https://ai-finance.org/wp-content/uploads/2023/11/icaif-23-agenda_updated-28nov2023.pdf) lists SimStock (C1) in the Time Series & Forecasting session. TSI Lab supplied the corrected oral acceptance rate of 7.2% for this paper.
- KDD 2024 scheduled CAFO (C2) in [Time Series II](https://www.kdd.org/kdd2024/research-track-papers/). [All 411 research papers received a speaking slot](https://techblog.lycorp.co.jp/ja/20241017a), so the record uses `allAccepted: true` and shows **Oral · Acceptance Rate 20.1%**. The [UNIST workshop award](https://sites.google.com/view/jaeho-kim/publications) is a separate distinction.

Two papers have no published rate in this review. For C6, the [ICLR Advances in Financial AI workshop](https://sites.google.com/view/iclr2026finai/home) has no confirmed submission total. For J7, the [Journal of Applied Physics](https://pubs.aip.org/aip/jap/pages/about) provides publication timing, and the available author surveys disagree on acceptance. Working papers have no rate.

## Author profile links

For a verified Google Scholar profile, set the author's `href` on each matching paper in `js/data.js`. Keep author names, contribution symbols and affiliations as published. Check the paper title on the profile or cross-check the institution, coauthors and the researcher's own page. Leave a name unlinked when the identity is uncertain. The PI has a shared profile in `membersData`.

The 2026-12-13 review added 18 profiles across 13 papers. The Scholar profile for [Inwoo Tae](https://scholar.google.com/citations?user=QcLeQXQAAAAJ&hl=en) lists HoTS under a different spacing of the author's name. For C6, the [OpenReview author list](https://openreview.net/forum?id=Lxb9SBRlG3) and [Yoon Kim's MIT page](https://people.csail.mit.edu/yoonkim/) identify the MIT researcher. The working paper profiles follow [Mihai Cucuringu's university page](https://www.math.ucla.edu/~mihai/) and [Dongwoo Lee's website](https://lee-jd.com/). The corrected [Ming Jin profile](https://scholar.google.com/citations?user=60rVqqcAAAAJ&hl=en) lists Time-MQA (C4).

## Author affiliations

J9 uses the December 2026 acceptance announcement and sole author supplied by TSI Lab. The [public code repository](https://github.com/TSI-yoontae/exact-worst-case-data-deletion) is the initial link. When the publisher record is available, add its URL as a `paper` link, keep the GitHub link, and check the affiliation against the article.

Checked on 2026-10-08. Each author can have an `affiliations` array in `js/data.js`. Store affiliations per paper, as recorded in its manuscript or publisher record, rather than assigning a person's present institution to every paper. The interface numbers institutions in first-author occurrence order, deduplicates shared institutions, and keeps those numbers stable when expanding the author list. Institutions are searchable in Publications. Existing author order, names, contribution markers, and corresponding-author markers are preserved.

Institution names are shortened consistently where appropriate (UNIST, KAIST); department names, postal addresses, and emails are omitted. Sources used for the published and accepted papers:

| Paper | Affiliation source |
| --- | --- |
| C17 · HoTS | [arXiv v1, title page](https://arxiv.org/pdf/2609.32426v1) |
| C16 · Evaluating LLMs in Finance | [arXiv v1, author footnote](https://arxiv.org/pdf/2602.14233v1) |
| C15 · Signature-informed Transformer | [arXiv v3, title page](https://arxiv.org/pdf/2510.03129v3) |
| C14–C7 · ICAIF 2026 | The site owner's supplied ICAIF 2026 poster lists the affiliations for the seven original papers. C14 uses the same authors' institutions from that 2026 roster; it was not included on the poster. |
| J8 · Decision-informed Neural Networks | [Final publisher record, expanded author information](https://www.sciencedirect.com/science/article/abs/pii/S0957417426032938); this supersedes the older preprint affiliation. |
| C6 · Forecasting Future Language | [arXiv v2, title page](https://arxiv.org/pdf/2602.21229v2); map the existing website authors only. The manuscript's Wonbin Ahn corresponds to the site's Ahn Wonbin. |
| J7 · Portable Single-Beam Magnetometer | [arXiv v1, title page](https://arxiv.org/pdf/2601.08716v1) |
| J6 · Deep Learning in Asset Management | [SSRN manuscript](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5593850), supplied by the site owner. |
| C5 · Fusing Narrative Semantics | [arXiv v1, title page](https://arxiv.org/pdf/2510.20699v1) |
| C4 · Time-MQA | [arXiv v2, title page](https://arxiv.org/pdf/2503.01875v2) |
| C3 · Geodesic Flow Kernels | [arXiv v2, title page](https://arxiv.org/pdf/2412.12864v2) |
| C2 · CAFO | [arXiv v2, title page](https://arxiv.org/pdf/2406.01833v2) |
| C1 · SimStock | [ACM paper](https://doi.org/10.1145/3604237.3626888), available in the owner's paper archive; also confirmed by the [official accepted-paper list](https://ai-finance.org/icaif-23-accepted-papers/). |
| J5 · Heterogeneous Trading Behaviors | [Published paper](https://www.sciencedirect.com/science/article/abs/pii/S1544612324005117), supplied by the site owner. |
| J4 · Identifying household finance heterogeneity | [Publisher's author and affiliation section](https://link.springer.com/article/10.1007/s10479-022-04900-3) |
| J3 · Household Financial Health | [Published paper](https://doi.org/10.1080/14697688.2023.2254335), title page in the owner's paper archive. |
| J2 · Stop-loss adjusted labels | [Published paper](https://www.sciencedirect.com/science/article/abs/pii/S1544612323006578), supplied by the site owner. |
| J1 · Apartment Price Index | [Published paper](https://doi.org/10.21023/JMF.33.3.3), first-page author footnote in the journal issue: Sangmyung University. |

The working papers with public manuscripts are [Portfolio Preference Elicitation](https://arxiv.org/pdf/2605.21409v1), [Temporal Representation Learning v1](https://arxiv.org/pdf/2407.13751v1), and [NavFormer v2](https://arxiv.org/pdf/2601.18800v2). For NavFormer, retain all verified joint institutions for each existing website author.

Leave unverified affiliations blank for Stop Loss Decisions. Do not infer affiliations from other papers or automatically replace the website's author roster with a preprint roster.

## Interface

Heading styles in `design.css` use the locally hosted EB Garamond variable font for Latin text and Noto Serif KR 600 for Hangul. Inter is used for body text, the wordmark and navigation. IBM Plex Mono is used for dates and identifiers. Font licenses are in `fonts/`.

After adding Korean titles, run `npm run build -- --refresh-korean` with Node 20 or newer and commit the updated `fonts/noto-serif-kr-600.woff2`. This optional command sends the distinct, sorted Hangul syllables to Google Fonts to generate a small subset. Regular builds and page visits use local files. New syllables use system fallback fonts until the next refresh.

Teaching has its own `#teaching` page. The old `#for-students?section=teaching` links still work, including links with a focus target. For Students contains the Reading list and Admissions. The legacy `#vacant` URL opens Admissions. The Publications link opens the paper archive directly and its adjacent menu includes Press coverage at `#news`. The legacy `#research-explorer` URL opens Publications. Research-direction links can prefill publication searches with `#publications?q=Portfolio`. The responsive menu, filters, disclosures, and language controls support keyboard access. React is bundled locally.

Members use Korean names followed by English names in parentheses. Students have a compact roster, alphabetized by Korean name within each program, without research-interest labels or portraits. The PI profile shows a portrait, biography and resource links. Its Positions and Awards tabs support keyboard navigation. Existing English spellings were restored from the previous site records. The six newly added members' spellings were approved by the owner on 2026-10-08. Page headings omit promotional subtitles.

The home page shows research areas with searchable keywords, selected publications and the latest updates. Announcements start with All and can be filtered by Publications, Funding or Lab news. Each tab shows the five newest entries, with a disclosure for older entries when available. Press coverage has its own `#news` route. The publication archive's Details buttons reveal affiliations and venue statistics.

The repository retains the previous Explorer and Terminal source files and figure assets for reference. The Terminal used synthetic data for its Forecast, Allocate, and Order book simulations. Figure sources are listed in `figures/README.md`.
