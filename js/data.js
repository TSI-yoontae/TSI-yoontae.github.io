window.TSI_Data = {};

window.TSI_Data.reviewStartYear = 2025;
 
// Year refers to the measurement period. reportedIn dates a source without a cohort year.
// Journal rates describe the venue. Only the paper's own year drives the archive filters.
window.TSI_Data.conferenceRankings = {
    NeurIPS: { rank: 'A*', source: 'https://portal.core.edu.au/conf-ranks/?search=NeurIPS&by=all&source=all&sort=atitle&page=1' },
    ICML: { rank: 'A*', source: 'https://portal.core.edu.au/conf-ranks/?search=ICML&by=all&source=all&sort=atitle&page=1' },
    ACL: { rank: 'A*', source: 'https://portal.core.edu.au/conf-ranks/196/' },
    AAAI: { rank: 'A*', source: 'https://portal.core.edu.au/conf-ranks/?search=AAAI&by=all&source=all&sort=atitle&page=1' },
    KDD: { rank: 'A*', source: 'https://portal.core.edu.au/conf-ranks/26/' },
};
window.TSI_Data.venueMetrics = {
    'neurips-2026': {
        conference: 'NeurIPS',
        acceptance: { rate: 100 * 7899 / 30709, year: 2026, source: 'https://blog.neurips.cc/2026/12/04/reflections-on-the-neurips-2026-main-track-review-process/' },
    },
    'icml-2026-position': {
        conference: 'ICML',
        acceptance: { rate: 100 * 215 / 742, year: 2026, source: 'https://www.linkedin.com/posts/icmlconf_decision-notifications-are-being-released-activity-7455685189479055361-PXq3' },
    },
    'icml-2026-main': {
        conference: 'ICML',
        acceptance: { rate: 100 * 6552 / 24661, year: 2026, source: 'https://media.icml.cc/Conferences/ICML2026/ICML2026_Fact_Sheet.pdf' },
    },
    'icaif-2026': {
        // The final main-conference list and oral selections use the same submission pool.
        acceptance: { rate: 100 * 215 / 1019, year: 2026, source: 'https://icaif2026.org/accepted-papers/' },
        oral: {
            selected: 52, submitted: 1019, year: 2026,
            source: 'https://icaif2026.org/accepted-papers/',
            submissionSource: 'https://ca.linkedin.com/in/sebastian-jaimungal-0353585',
        },
    },
    'icaif-2025': {
        acceptance: { rate: 100 * 113 / 349, year: 2025, source: 'https://www.linkedin.com/posts/6estates_icaif2025-aiinfinance-financialai-activity-7402715238133125120-fZu5' },
        oral: { selected: 54, submitted: 349, year: 2025, source: 'https://icaif25.org/overview/' },
    },
    'acl-2025': {
        conference: 'ACL',
        acceptance: { rate: 20.3, year: 2025, source: 'https://aclanthology.org/2025.acl-long.0.pdf' },
    },
    'aaai-2025': {
        conference: 'AAAI',
        acceptance: { rate: 23.4, year: 2025, source: 'https://aaai.org/wp-content/uploads/2025/06/Sponsorship-Infographic-v2.pdf' },
    },
    'kdd-2024': {
        conference: 'KDD',
        acceptance: { rate: 100 * 411 / 2046, year: 2024, source: 'https://dbjapan.dbsj.org/archives/list/dbjapan@dbsj.org/thread/WLM3OFAMFXYZDJZM2ZSEXMHAOUPHNAOH/' },
        oral: {
            allAccepted: true, year: 2024, source: 'https://www.kdd.org/kdd2024/research-track-papers/',
            note: 'All 411 research papers received an oral presentation slot',
        },
    },
    'icaif-2023': {
        acceptance: { rate: 100 * 79 / 200, year: 2023, source: 'https://note.com/japan_d2/n/n6e06bf3a07c2' },
        oral: { rate: 7.2, year: 2023, note: 'Oral rate provided by TSI Lab' },
    },
    'cnsns': {
        acceptance: { rate: 17, approximate: true, reportedIn: 2026, source: 'https://scienceaijournal.com/journals/communications-in-nonlinear-science-and-numerical-simulation-1007-5704' },
    },
    'expert-systems-with-applications': {
        acceptance: { rate: 11, reportedIn: 2026, source: 'https://manusights.com/blog/expert-systems-with-applications-submission-guide' },
    },
    'journal-of-portfolio-management': {
        acceptance: { rate: 11, reportedIn: 2024, source: 'https://www.linkedin.com/posts/sebastien-page_a-client-just-asked-me-to-advise-their-research-activity-7188894682649645059-ogN4' },
    },
    'finance-research-letters': {
        acceptance: { rate: 28, reportedIn: 2024, source: 'https://doi.org/10.1016/j.jbankfin.2024.107093' },
    },
    'annals-of-operations-research': {
        acceptance: { rate: 16, approximate: true, reportedIn: 2023, source: 'https://www.linkedin.com/posts/asil-oztekin-ph-d-82b32210_annals-of-operations-research-activity-7048723099080388609-yu7h' },
    },
    'quantitative-finance': {
        acceptance: { rate: 23, year: 2025, source: 'https://www.tandfonline.com/action/journalInformation?journalCode=rquf20&show=instructions' },
    },
    'journal-of-money-and-finance': {
        acceptance: { rate: 53, average: true, period: '2022–2025', source: 'https://www.kmfa.or.kr/finance/paper_submission_guide.php' },
    },
};

window.TSI_Data.publications = [
    // Keep NeurIPS and ICML papers at the top of the archive.
    {
        id: "[C17]",
        researchAreas: ["dl"],
        title: "HoTS: Homophily-Aware Temperature Scaling for Graph Neural Network Calibration",
        authors: [
            { name: "In Woo Tae", href: "https://scholar.google.com/citations?user=QcLeQXQAAAAJ&hl=en", affiliations: ["UNIST"] },
            { name: "Yoontae Hwang†", isHighlight: true, affiliations: ["Pusan National University"] },
            { name: "Yongjae Lee†", href: "https://scholar.google.co.kr/citations?user=dAMXPRcAAAAJ&hl=ko", affiliations: ["UNIST", "LinqAlpha"] }
        ],
        venue: "NeurIPS 2026 · Main Track",
        metricsKey: 'neurips-2026',
        links: [
            { text: "paper", href: "https://openreview.net/forum?id=woxrGUwgJ3" },
            { text: "arXiv", href: "https://arxiv.org/abs/2609.32426" }
        ],
        topics: ["Graph Neural Networks", "Deep Learning"]
    },
    { 
        id: "[C16]",
        researchAreas: ["finance", "agents"],
        title: "Evaluating LLMs in Finance Requires Explicit Bias Consideration", 
        authors: [ 
            { name: "Yaxuan Kong*", href: "https://scholar.google.com/citations?user=NWq7sGMAAAAJ&hl=en", affiliations: ["University of Oxford"] },
            { name: "Hoyoung Lee*", href: "https://scholar.google.com/citations?user=12kx1B4AAAAJ&hl=en", affiliations: ["UNIST"] },
            { name: "Yoontae Hwang*", isHighlight: true, affiliations: ["Pusan National University"] },
            { name: "Alejandro Lopez-Lira", href: "https://scholar.google.com/citations?user=Zw2m_aYAAAAJ&hl=en", affiliations: ["University of Florida"] },
            { name: "Bradford Levy", href: "https://scholar.google.com/citations?user=6ozY3XQAAAAJ&hl=en", affiliations: ["University of Chicago Booth School of Business"] },
            { name: "Dhagash Mehta", href: "https://scholar.google.com/citations?user=J7fyX_sAAAAJ&hl=en", affiliations: ["BlackRock"] },
            { name: "Qingsong Wen", href: "https://scholar.google.com/citations?user=vjPJvwYAAAAJ&hl=en", affiliations: ["Squirrel Ai Learning", "University of Oxford"] },
            { name: "Chanyeol Choi", href: "https://scholar.google.com/citations?user=rZJmV78AAAAJ&hl=en", affiliations: ["LinqAlpha"] },
            { name: "Yongjae Lee†", href: "https://scholar.google.co.kr/citations?user=dAMXPRcAAAAJ&hl=ko", affiliations: ["UNIST"] },
            { name: "Stefan Zohren†", href: "https://scholar.google.co.uk/citations?user=mtNQD-8AAAAJ&hl=en", affiliations: ["University of Oxford"] }
        ], 
        venue: "ICML 2026 · Position Track",
        metricsKey: 'icml-2026-position',
        links: [ { text: "paper", href: "https://arxiv.org/pdf/2602.14233v1" } ], 
        topics: ["Large Language Models", "Finance", "Bias"] 
    },
    { 
        id: "[C15]",
        researchAreas: ["finance"],
        title: "Signature-informed Transformer for Asset Allocation", 
        authors: [ 
            { name: "Yoontae Hwang", isHighlight: true, affiliations: ["Pusan National University"] },
            { name: "Stefan Zohren", href: "https://scholar.google.co.uk/citations?user=mtNQD-8AAAAJ&hl=en", affiliations: ["University of Oxford"] }
        ], 
        venue: "ICML 2026 · Main Track",
        metricsKey: 'icml-2026-main',
        links: [ 
            { text: "paper", href: "https://arxiv.org/abs/2510.03129" }, 
            { text: "code", href: "https://github.com/Yoontae6719/Signature-Informed-Transformer-For-Asset-Allocation" } 
        ], 
        topics: ["Portfolio Theory", "Deep Learning"] 
    },
    {
        id: "[J9]",
        researchAreas: ["dl"],
        title: "Exact Worst-Case Data Deletion as an Order-Statistic Equilibrium Problem in Scalar Nonlinear M-Estimation",
        authors: [
            { name: "Yoontae Hwang", isHighlight: true }
        ],
        venue: "Communications in Nonlinear Science and Numerical Simulation (CNSNS) · 2026",
        metricsKey: 'cnsns',
        links: [
            { text: "GitHub", href: "https://github.com/TSI-yoontae/exact-worst-case-data-deletion" }
        ],
        topics: ["Data Deletion", "Order Statistics", "M-Estimation", "Robust Statistics", "OSIF"]
    },
    {
        id: "[C14]",
        researchAreas: ["finance", "agents"],
        title: "The Division of Research: Information Access and Independent-Book Capacity in LLM Investment Teams",
        authors: [
            { name: "Doohwi Cha", href: "https://scholar.google.com/citations?user=HombRr0AAAAJ&hl=en", affiliations: ["Mirae Asset Securities"] },
            { name: "Minjae Lee", href: "https://scholar.google.com/citations?user=rkWGpNIAAAAJ&hl=en", affiliations: ["Independent Researcher"] },
            { name: "Minsuk Sung", href: "https://scholar.google.com/citations?user=_tRU3aIAAAAJ&hl=en", affiliations: ["Korea University"] },
            { name: "Juyeong Lee", href: "https://scholar.google.com/citations?user=ch1G8zUAAAAJ&hl=en", affiliations: ["EY Consulting"] },
            { name: "Seunghan Son", affiliations: ["Independent Researcher"] },
            { name: "Donghwa Seo", affiliations: ["DS Investment & Securities"] },
            { name: "Yoontae Hwang†", isHighlight: true, affiliations: ["Pusan National University"] }
        ],
        venue: "ICAIF 2026 · Main Track",
        metricsKey: 'icaif-2026',
        links: [{ text: "ACM", href: "https://doi.org/10.1145/3858063.3858812" }],
        topics: ["Large Language Models", "Portfolio Theory", "Finance"]
    },
    {
        id: "[C13]",
        researchAreas: ["finance"],
        title: "AlphaLeak: What ‘Blind’ LLM Trading Benchmarks Still See",
        authors: [
            { name: "Minsuk Sung", href: "https://scholar.google.com/citations?user=_tRU3aIAAAAJ&hl=en", affiliations: ["Korea University"] },
            { name: "Doohwi Cha", href: "https://scholar.google.com/citations?user=HombRr0AAAAJ&hl=en", affiliations: ["Mirae Asset Securities"] },
            { name: "Juyeong Lee", href: "https://scholar.google.com/citations?user=ch1G8zUAAAAJ&hl=en", affiliations: ["EY Consulting"] },
            { name: "Minjae Lee", href: "https://scholar.google.com/citations?user=rkWGpNIAAAAJ&hl=en", affiliations: ["Independent Researcher"] },
            { name: "Donghwa Seo", affiliations: ["DS Investment & Securities"] },
            { name: "Seunghan Son", affiliations: ["Independent Researcher"] },
            { name: "Yoontae Hwang†", isHighlight: true, affiliations: ["Pusan National University"] }
        ],
        venue: "ICAIF 2026 · Main Track",
        metricsKey: 'icaif-2026',
        presentation: 'Oral',
        links: [{ text: "ACM", href: "https://doi.org/10.1145/3858063.3858725" }],
        topics: ["Large Language Models", "Trading", "Finance"]
    },
    {
        id: "[C12]",
        researchAreas: ["finance"],
        title: "Semantic Credibility: Cold-Start Priors for Novel Insurance Claim Codes with LLM Embeddings",
        authors: [
            { name: "Yejin Kim", href: "https://scholar.google.com/citations?user=RT2PhEsAAAAJ&hl=ko", affiliations: ["Meritz Fire & Marine Insurance"] },
            { name: "Joonhyung Kim", affiliations: ["Meritz Fire & Marine Insurance"] },
            { name: "Youngbin Lee", href: "https://scholar.google.com/citations?user=iPgVqcEAAAAJ&hl=ko", affiliations: ["Elice"] },
            { name: "Yoontae Hwang†", isHighlight: true, affiliations: ["Pusan National University"] }
        ],
        venue: "ICAIF 2026 · Main Track",
        metricsKey: 'icaif-2026',
        links: [{ text: "ACM", href: "https://doi.org/10.1145/3858063.3858799" }],
        topics: ["Large Language Models", "Finance"]
    },
    {
        id: "[C11]",
        researchAreas: ["finance"],
        title: "CallRank: Isolating What Changed in Earnings-Call Q&A for Sector Ranking and Cost-Adjusted Alpha",
        authors: [
            { name: "Doohwi Cha", href: "https://scholar.google.com/citations?user=HombRr0AAAAJ&hl=en", affiliations: ["Mirae Asset Securities"] },
            { name: "Minsuk Sung", href: "https://scholar.google.com/citations?user=_tRU3aIAAAAJ&hl=en", affiliations: ["Korea University"] },
            { name: "Seunghan Son", affiliations: ["Independent Researcher"] },
            { name: "Juyeong Lee", href: "https://scholar.google.com/citations?user=ch1G8zUAAAAJ&hl=en", affiliations: ["EY Consulting"] },
            { name: "Donghwa Seo", affiliations: ["DS Investment & Securities"] },
            { name: "Minjae Lee", href: "https://scholar.google.com/citations?user=rkWGpNIAAAAJ&hl=en", affiliations: ["Independent Researcher"] },
            { name: "Hyeonjun Yeo", href: "https://scholar.google.com/citations?user=BxqAB8gAAAAJ&hl=en", affiliations: ["Seoul National University"] },
            { name: "Yoontae Hwang†", isHighlight: true, affiliations: ["Pusan National University"] }
        ],
        venue: "ICAIF 2026 · Main Track",
        metricsKey: 'icaif-2026',
        presentation: 'Oral',
        links: [{ text: "ACM", href: "https://doi.org/10.1145/3858063.3858800" }],
        topics: ["Natural Language Processing", "Trading", "Finance"]
    },
    {
        id: "[C10]",
        researchAreas: ["finance"],
        title: "Decision-Focused Learning of the Gerber Threshold",
        authors: [
            { name: "Juyeong Lee", href: "https://scholar.google.com/citations?user=ch1G8zUAAAAJ&hl=en", affiliations: ["EY Consulting"] },
            { name: "Donghwa Seo", affiliations: ["DS Investment & Securities"] },
            { name: "Minjae Lee", href: "https://scholar.google.com/citations?user=rkWGpNIAAAAJ&hl=en", affiliations: ["Independent Researcher"] },
            { name: "Seunghan Son", affiliations: ["Independent Researcher"] },
            { name: "Minsuk Sung", href: "https://scholar.google.com/citations?user=_tRU3aIAAAAJ&hl=en", affiliations: ["Korea University"] },
            { name: "Doohwi Cha", href: "https://scholar.google.com/citations?user=HombRr0AAAAJ&hl=en", affiliations: ["Mirae Asset Securities"] },
            { name: "Yoontae Hwang†", isHighlight: true, affiliations: ["Pusan National University"] }
        ],
        venue: "ICAIF 2026 · Main Track",
        metricsKey: 'icaif-2026',
        presentation: 'Oral',
        links: [{ text: "ACM", href: "https://doi.org/10.1145/3858063.3858807" }],
        topics: ["Optimization", "Finance"]
    },
    {
        id: "[C9]",
        researchAreas: ["finance", "market"],
        title: "SlipClock: A Conditional Displayed-Depth Cost Benchmark for Evaluating Financial AI Strategies in Crypto Futures",
        authors: [
            { name: "Seunghan Son", affiliations: ["Independent Researcher"] },
            { name: "Doohwi Cha", href: "https://scholar.google.com/citations?user=HombRr0AAAAJ&hl=en", affiliations: ["Mirae Asset Securities"] },
            { name: "Minjae Lee", href: "https://scholar.google.com/citations?user=rkWGpNIAAAAJ&hl=en", affiliations: ["Independent Researcher"] },
            { name: "Juyeong Lee", href: "https://scholar.google.com/citations?user=ch1G8zUAAAAJ&hl=en", affiliations: ["EY Consulting"] },
            { name: "Minsuk Sung", href: "https://scholar.google.com/citations?user=_tRU3aIAAAAJ&hl=en", affiliations: ["Korea University"] },
            { name: "Donghwa Seo", affiliations: ["DS Investment & Securities"] },
            { name: "Yoontae Hwang†", isHighlight: true, affiliations: ["Pusan National University"] }
        ],
        venue: "ICAIF 2026 · Main Track",
        metricsKey: 'icaif-2026',
        links: [{ text: "ACM", href: "https://doi.org/10.1145/3858063.3858813" }],
        topics: ["Trading", "Finance"]
    },
    {
        id: "[C8]",
        researchAreas: ["finance"],
        title: "Metropolitan Housing Signals for Treasury Duration Risk Management",
        authors: [
            { name: "Doohwi Cha", href: "https://scholar.google.com/citations?user=HombRr0AAAAJ&hl=en", affiliations: ["Mirae Asset Securities"] },
            { name: "Hyeonjun Yeo", href: "https://scholar.google.com/citations?user=BxqAB8gAAAAJ&hl=en", affiliations: ["Seoul National University"] },
            { name: "Gyuil Jung", affiliations: ["Mirae Asset Securities"] },
            { name: "Jeongkyoo You", affiliations: ["Mirae Asset Securities"] },
            { name: "Minsuk Sung", href: "https://scholar.google.com/citations?user=_tRU3aIAAAAJ&hl=en", affiliations: ["Korea University"] },
            { name: "Donghwa Seo", affiliations: ["DS Investment & Securities"] },
            { name: "Minjae Lee", href: "https://scholar.google.com/citations?user=rkWGpNIAAAAJ&hl=en", affiliations: ["Independent Researcher"] },
            { name: "Seunghan Son", affiliations: ["Independent Researcher"] },
            { name: "Juyeong Lee", href: "https://scholar.google.com/citations?user=ch1G8zUAAAAJ&hl=en", affiliations: ["EY Consulting"] },
            { name: "Yoontae Hwang†", isHighlight: true, affiliations: ["Pusan National University"] }
        ],
        venue: "ICAIF 2026 · Main Track",
        metricsKey: 'icaif-2026',
        links: [{ text: "ACM", href: "https://doi.org/10.1145/3858063.3858827" }],
        topics: ["Household Finance", "Time-Series Analysis", "Finance"]
    },
    {
        id: "[C7]",
        researchAreas: ["finance", "market"],
        title: "Neural Estimation of Irreversibility in Real and Simulated Limit Order Book Paths",
        authors: [
            { name: "Hyeonjun Yeo", href: "https://scholar.google.com/citations?user=BxqAB8gAAAAJ&hl=en", affiliations: ["Seoul National University"] },
            { name: "Doohwi Cha", href: "https://scholar.google.com/citations?user=HombRr0AAAAJ&hl=en", affiliations: ["Mirae Asset Securities"] },
            { name: "Yoontae Hwang†", isHighlight: true, affiliations: ["Pusan National University"] }
        ],
        venue: "ICAIF 2026 · Main Track",
        metricsKey: 'icaif-2026',
        presentation: 'Oral',
        links: [{ text: "ACM", href: "https://doi.org/10.1145/3858063.3858900" }, { text: "arXiv", href: "https://arxiv.org/abs/2610.16151" }],
        topics: ["Time-Series Analysis", "Trading", "Deep Learning"]
    },
    {
        id: "[J8]",
        researchAreas: ["finance"],
        title: "Decision-informed Neural Networks with Large Language Model Integration for Portfolio Optimization",
        authors: [
            { name: "Yoontae Hwang", isHighlight: true, affiliations: ["Pusan National University"] },
            { name: "Yaxuan Kong", href: "https://scholar.google.com/citations?user=NWq7sGMAAAAJ&hl=en", affiliations: ["University of Oxford"] },
            { name: "Stefan Zohren", href: "https://scholar.google.co.uk/citations?user=mtNQD-8AAAAJ&hl=en", affiliations: ["University of Oxford"] },
            { name: "Yongjae Lee", href: "https://scholar.google.co.kr/citations?user=dAMXPRcAAAAJ&hl=ko", affiliations: ["UNIST", "LinqAlpha"] }
        ],
        venue: "Expert Systems with Applications · 2026",
        metricsKey: 'expert-systems-with-applications',
        award: "Rising Scholar Award @the Korean Academic Society of Business Administration 2025",
        links: [
            { text: "paper", href: "https://www.sciencedirect.com/science/article/pii/S0957417426032938" },
            { text: "code", href: "https://github.com/Yoontae6719/Decision-informed-Neural-Networks-with-Large-Language-Model-Integration-for-Portfolio-Optimization/tree/main" }
        ],
        topics: ["Portfolio Theory", "Deep Learning"]
    },
    { 
        id: "[C6]", 
        researchAreas: ["finance"],
        title: "Forecasting Future Language: Context Design for Mention Markets", 
        authors: [ 
            { name: "Sumin Kim", href: "https://scholar.google.com/citations?user=9uRupMIAAAAJ&hl=en", affiliations: ["LinqAlpha"] },
            { name: "Jihoon Kwon", href: "https://scholar.google.com/citations?user=AFBlcwsAAAAJ&hl=en", affiliations: ["LinqAlpha"] },
            { name: "Yoon Kim", href: "https://scholar.google.com/citations?user=n_ts4eYAAAAJ&hl=en", affiliations: ["Massachusetts Institute of Technology"] },
            { name: "Ahn Wonbin", affiliations: ["LG AI Research"] },
            { name: "Alejandro Lopez-Lira", href: "https://scholar.google.com/citations?user=Zw2m_aYAAAAJ&hl=en", affiliations: ["University of Florida"] },
            { name: "Yongjae Lee", href: "https://scholar.google.co.kr/citations?user=dAMXPRcAAAAJ&hl=ko", affiliations: ["UNIST"] },
            { name: "Yoontae Hwang", isHighlight: true, affiliations: ["Pusan National University"] },
            { name: "Jaewon Lee", affiliations: ["Seoul National University"] },
            { name: "Raffi Khatchadourian", href: "https://scholar.google.com/citations?user=FYDRJEoAAAAJ&hl=en", affiliations: ["IBM"] },
            { name: "Chanyeol Choi", href: "https://scholar.google.com/citations?user=rZJmV78AAAAJ&hl=en", affiliations: ["LinqAlpha"] }
        ], 
        venue: "ICLR 2026 · Workshop · Submitted to another venue",
        links: [ { text: "paper", href: "https://arxiv.org/pdf/2602.21229" } ], 
        topics: ["Natural Language Processing", "Finance"] 
    },
    { 
        id: "[J7]", 
        researchAreas: ["dl"],
        title: "Portable Single-Beam Atomic Total-Field Magnetometer for Stand-off Magnetic Sensing", 
        authors: [ 
            { name: "Heonsik Lee", affiliations: ["OAQ Co. Ltd."] },
            { name: "Hyunbeen Lee", affiliations: ["OAQ Co. Ltd."] },
            { name: "Minseok Choi", affiliations: ["OAQ Co. Ltd.", "KAIST"] },
            { name: "Yoontae Hwang", isHighlight: true, affiliations: ["Pusan National University"] },
            { name: "Deok-Young Lee", affiliations: ["OAQ Co. Ltd.", "KAIST", "Arrakis Technologies Corp."] }
        ], 
        venue: "Journal of Applied Physics · 2026",
        links: [ { text: "paper", href: "https://arxiv.org/abs/2601.08716v1" } ], 
        topics: ["AI in Science"] 
    },
    { 
        id: "[J6]", 
        researchAreas: ["finance"],
        title: "Deep Learning in Asset Management: Architectures, Applications, and Challenges", 
        authors: [ 
            { name: "Yoontae Hwang", isHighlight: true, affiliations: ["Pusan National University"] },
            { name: "Youngbin Lee", href: "https://scholar.google.com/citations?user=iPgVqcEAAAAJ&hl=ko", affiliations: ["Elice"] },
            { name: "Junhyeong Lee", href: "https://www.notion.so/unist-felab/Junhyeong-Lee-f6429c27e45d44ad84222b5232f7d1cb", affiliations: ["UNIST"] },
            { name: "Stefan Zohren", href: "https://scholar.google.co.uk/citations?user=mtNQD-8AAAAJ&hl=en", affiliations: ["University of Oxford"] },
            { name: "Jang Ho Kim", href: "https://scholar.google.co.kr/citations?hl=ko&authuser=1&user=uTiqWBMAAAAJ", affiliations: ["Korea University"] },
            { name: "Yongjae Lee", href: "https://scholar.google.co.kr/citations?user=dAMXPRcAAAAJ&hl=en", affiliations: ["UNIST"] },
            { name: "Woo Chang Kim", href: "https://scholar.google.co.kr/citations?user=7NmBs1kAAAAJ&hl=en", affiliations: ["KAIST"] },
            { name: "Frank J Fabozzi", href: "https://scholar.google.com/citations?user=tqXS4IMAAAAJ&hl=en", affiliations: ["Johns Hopkins University"] }
        ], 
        venue: "The Journal of Portfolio Management · 2025",
        metricsKey: 'journal-of-portfolio-management',
        links: [{ text: "paper", href: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5593850" }], 
        topics: ["Portfolio Theory", "Deep Learning", "Survey"] 
    },
    { 
        id: "[C5]", 
        researchAreas: ["finance"],
        title: "Fusing Narrative Semantics for Financial Volatility Forecasting", 
        authors: [ 
            { name: "Yaxuan Kong*", href: "https://scholar.google.com/citations?user=NWq7sGMAAAAJ&hl=en", affiliations: ["University of Oxford"] },
            { name: "Yoontae Hwang*", isHighlight: true, affiliations: ["Pusan National University"] },
            { name: "Marcus Kaiser", affiliations: ["Deutsche Bank AG"] },
            { name: "Chris Vryonides", affiliations: ["Deutsche Bank AG"] },
            { name: "Roel Oomen", href: "https://scholar.google.com/citations?user=t_HsNHMAAAAJ&hl=en", affiliations: ["Deutsche Bank AG"] },
            { name: "Stefan Zohren", href: "https://scholar.google.co.uk/citations?user=mtNQD-8AAAAJ&hl=en", affiliations: ["University of Oxford"] }
        ], 
        venue: "ICAIF 2025 · Main Track",
        metricsKey: 'icaif-2025',
        award: "Oxford & Deutsche Bank Project", 
        links: [ 
            { text: "ACM", href: "https://doi.org/10.1145/3768292.3771256" },
            { text: "arXiv", href: "https://arxiv.org/abs/2510.20699" },
            { text: "code", href: "https://github.com/Yoontae6719/M2VN-Multi-Modal-Learning-Network-for-Volatility-Forecasting" } 
        ], 
        topics: ["Time-Series Analysis", "Deep Learning"] 
    },
    { 
        id: "[C4]", 
        researchAreas: ["dl"],
        title: "Time-MQA: Time Series Multi-Task Question Answering with Context Enhancement", 
        authors: [ 
            { name: "Yaxuan Kong*", href: "https://scholar.google.com/citations?user=NWq7sGMAAAAJ&hl=en", affiliations: ["University of Oxford"] },
            { name: "Yiyuan Yang*", href: "https://scholar.google.co.kr/citations?user=FUuGvZIAAAAJ&hl=en", affiliations: ["University of Oxford", "PyPOTS Research"] },
            { name: "Yoontae Hwang", isHighlight: true, affiliations: ["University of Oxford"] },
            { name: "Wenjie Du", href: "https://scholar.google.com/citations?user=j9qvUg0AAAAJ&hl=en", affiliations: ["PyPOTS Research"] },
            { name: "Stefan Zohren", href: "https://scholar.google.co.uk/citations?user=mtNQD-8AAAAJ&hl=en", affiliations: ["University of Oxford"] },
            { name: "Zhangyang Wang", href: "https://scholar.google.com/citations?user=pxFyKAIAAAAJ&hl=en", affiliations: ["University of Texas at Austin"] },
            { name: "Ming Jin", href: "https://scholar.google.com/citations?user=60rVqqcAAAAJ&hl=en", affiliations: ["Griffith University"] },
            { name: "Qingsong Wen", href: "https://scholar.google.com/citations?user=vjPJvwYAAAAJ&hl=en", affiliations: ["University of Oxford", "Squirrel Ai Learning"] }
        ], 
        venue: "ACL 2025 · Main Track",
        metricsKey: 'acl-2025',
        links: [ 
            { text: "paper", href: "https://arxiv.org/abs/2503.01875" }, 
            { text: "Hugging Face", href: "https://huggingface.co/Time-MQA" } 
        ], 
        topics: ["Time-Series Analysis", "Deep Learning"] 
    },
    { 
        id: "[C3]", 
        researchAreas: ["dl"],
        title: "Geodesic Flow Kernels for Semi-Supervised Learning on Mixed-Variable Tabular Dataset", 
        authors: [ 
            { name: "Yoontae Hwang", isHighlight: true, affiliations: ["University of Oxford"] },
            { name: "Yongjae Lee", href: "https://scholar.google.co.kr/citations?user=dAMXPRcAAAAJ&hl=ko", affiliations: ["UNIST"] }
        ], 
        venue: "AAAI 2025 · Main Track",
        metricsKey: 'aaai-2025',
        links: [ 
            { text: "paper", href: "https://arxiv.org/abs/2412.12864" }, 
            { text: "code", href: "https://github.com/Yoontae6719/Geodesic-Flow-Kernels-for-Semi-Supervised-Learning-on-Mixed-Variable-Tabular-Dataset" }, 
            { text: "seminar@UNIST", href: "ppt/GFTab_UNIST.pdf" } 
        ], 
        topics: ["Tabular Modeling", "Deep Learning"] 
    },
    { 
        id: "[C2]", 
        researchAreas: ["dl"],
        title: "CAFO: Feature-Centric Explanation on Time Series Classification", 
        authors: [ 
            { name: "Jaeho Kim", href: "https://sites.google.com/view/jaeho-kim", affiliations: ["UNIST"] },
            { name: "Seok-ju Hahn", href: "https://vaseline555.github.io/", affiliations: ["UNIST"] },
            { name: "Yoontae Hwang", isHighlight: true, affiliations: ["UNIST"] },
            { name: "Junghye Lee", href: "https://d3mlab.snu.ac.kr/members/principal-investigator", affiliations: ["Seoul National University"] },
            { name: "Seulki Lee", href: "https://scholar.google.com/citations?hl=en&user=qhI7uVMAAAAJ", affiliations: ["UNIST"] }
        ], 
        venue: "KDD 2024 · Research Track",
        metricsKey: 'kdd-2024',
        presentation: 'Oral',
        award: "Best Poster Award, @UNIST AI Tech Workshop 2024", 
        links: [ 
            { text: "paper", href: "https://arxiv.org/abs/2406.01833" }, 
            { text: "code", href: "https://github.com/eai-lab/CAFO" } 
        ], 
        topics: ["Time-Series Analysis", "Deep Learning"] 
    },
    {
        id: "[J5]",
        researchAreas: ["finance"],
        title: "Heterogeneous Trading Behaviors of Individual Investors",
        authors: [
            { name: "Yoontae Hwang", isHighlight: true, affiliations: ["UNIST"] },
            { name: "Junpyo Park", href: "https://www.notion.so/unist-felab/Junpyo-Park-187b74eaaae847a98175664018bebea8", affiliations: ["UNIST"] },
            { name: "Jang Ho Kim", href: "https://scholar.google.co.kr/citations?hl=ko&authuser=1&user=uTiqWBMAAAAJ", affiliations: ["Korea University"] },
            { name: "Yongjae Lee", href: "https://scholar.google.co.kr/citations?user=dAMXPRcAAAAJ&hl=ko", affiliations: ["UNIST"] },
            { name: "Frank J Fabozzi", href: "https://scholar.google.com/citations?user=tqXS4IMAAAAJ&hl=en", affiliations: ["Johns Hopkins University"] }
        ],
        venue: "Finance Research Letters (FRL) · 2024",
        metricsKey: 'finance-research-letters',
        links: [{ text: "paper", href: "https://www.sciencedirect.com/science/article/abs/pii/S1544612324005117" }],
        topics: ["Trading", "Deep Learning"]
    },
    { 
        id: "[C1]", 
        researchAreas: ["finance"],
        title: "SimStock : Representation Model for Stock Similarities", 
        authors: [ 
            { name: "Yoontae Hwang", isHighlight: true, affiliations: ["UNIST"] },
            { name: "Junhyeong Lee", href: "https://www.notion.so/unist-felab/Junhyeong-Lee-f6429c27e45d44ad84222b5232f7d1cb", affiliations: ["UNIST"] },
            { name: "Daham Kim", href: "https://www.linkedin.com/in/daham-kim/", affiliations: ["Cornell University"] },
            { name: "Seunghwan Noh", affiliations: ["UNIST"] },
            { name: "Joohwan Hong", href: "https://www.notion.so/unist-felab/Joohwan-Hong-Ph-D-a93266780e6a407a866e8b7ec7d47129", affiliations: ["UNIST"] },
            { name: "Yongjae Lee", href: "https://scholar.google.co.kr/citations?user=dAMXPRcAAAAJ&hl=ko", affiliations: ["UNIST"] }
        ], 
        venue: "ICAIF 2023 · Main Track",
        metricsKey: 'icaif-2023',
        presentation: 'Oral',
        links: [ 
            { text: "paper", href: "https://dl.acm.org/doi/10.1145/3604237.3626888" }, 
            { text: "code", href: "https://github.com/Yoontae6719/SimStock-Representation-Model-for-Stock-Similarities" }, 
            { text: "seminar@SKKU", href: "ppt/SimStock_SKKU.pdf" } 
        ], 
        topics: ["Trading", "Deep Learning"] 
    },
    { 
        id: "[J4]", 
        researchAreas: ["finance"],
        title: "Identifying household finance heterogeneity via deep clustering", 
        authors: [ 
            { name: "Yoontae Hwang", isHighlight: true, affiliations: ["UNIST"] },
            { name: "Yongjae Lee", href: "https://scholar.google.co.kr/citations?user=dAMXPRcAAAAJ&hl=ko", affiliations: ["UNIST"] },
            { name: "Frank J Fabozzi", href: "https://scholar.google.com/citations?user=tqXS4IMAAAAJ&hl=en", affiliations: ["EDHEC Business School"] }
        ], 
        venue: "Annals of Operations Research (ANOR) · 2023",
        metricsKey: 'annals-of-operations-research',
        links: [{ text: "paper", href: "https://link.springer.com/article/10.1007/s10479-022-04900-3" }], 
        topics: ["Household Finance", "Deep Learning"] 
    },
    { 
        id: "[J3]", 
        researchAreas: ["finance"],
        title: "Household Financial Health: A Machine Learning Approach for Data-Driven Diagnosis and Prescription", 
        authors: [ 
            { name: "Kyeongbin Kim*", href: "https://www.linkedin.com/in/kimkyle95/", affiliations: ["UNIST"] },
            { name: "Yoontae Hwang*", isHighlight: true, isUnderlined: false, affiliations: ["UNIST"] },
            { name: "Dongcheol Lim", href: "https://www.linkedin.com/in/dongclim0613/", affiliations: ["Seoul National University"] },
            { name: "Suhyeon Kim", href: "https://www.linkedin.com/in/sh-kim1026/", affiliations: ["Kyungpook National University"] },
            { name: "Junghye Lee", href: "https://d3mlab.snu.ac.kr/members/principal-investigator", affiliations: ["Seoul National University"] },
            { name: "Yongjae Lee", href: "https://scholar.google.co.kr/citations?user=dAMXPRcAAAAJ&hl=ko", affiliations: ["UNIST"] }
        ], 
        venue: "Quantitative Finance (QF) · 2023",
        metricsKey: 'quantitative-finance',
        award: "Commendation Award, @Commissioner of Statistics Korea 2020", 
        links: [{ text: "paper", href: "https://www.tandfonline.com/doi/full/10.1080/14697688.2023.2254335" }], 
        topics: ["Household Finance", "Deep Learning"] 
    },
    { 
        id: "[J2]", 
        researchAreas: ["finance"],
        title: "Stop-loss adjusted labels for machine learning-based trading of risky assets", 
        authors: [ 
            { name: "Yoontae Hwang", isHighlight: true, affiliations: ["UNIST"] },
            { name: "Junpyo Park", href: "https://www.notion.so/unist-felab/Junpyo-Park-187b74eaaae847a98175664018bebea8", affiliations: ["UNIST"] },
            { name: "Dong-Young Lim", href: "https://sites.google.com/view/dlim/group?authuser=0", affiliations: ["UNIST"] },
            { name: "Yongjae Lee", href: "https://scholar.google.co.kr/citations?user=dAMXPRcAAAAJ&hl=ko", affiliations: ["UNIST"] }
        ], 
        venue: "Finance Research Letters (FRL) · 2023",
        metricsKey: 'finance-research-letters',
        links: [ 
            { text: "paper", href: "https://www.sciencedirect.com/science/article/abs/pii/S1544612323006578" }, 
            { text: "code", href: "https://github.com/Yoontae6719/Stop-loss-adjusted-labels" } 
        ], 
        topics: ["Trading", "Deep Learning"] 
    },
    { 
        id: "[J1]", 
        researchAreas: ["finance"],
        title: "A Study on the Estimation of Apartment Price Index: Focused on the Machine Learning Algorithm", 
        authors: [{ name: "Yoontae Hwang", isHighlight: true, affiliations: ["Sangmyung University"] }],
        venue: "Journal of Money & Finance (KMFA) · 2019 · South Korea",
        metricsKey: 'journal-of-money-and-finance',
        links: [{ text: "paper", href: "https://kiss.kstudy.com/Detail/Ar?key=3707638" }], 
        topics: ["Household Finance", "Time-Series Analysis", "Deep Learning"] 
    }
];

window.TSI_Data.workingPapers = [

    {
        id: "[W]",
        researchAreas: ["finance"],
        title: "Stop Loss Decisions",
        authors: [
            { name: "Yoontae Hwang", isHighlight: true },
            { name: "Mihai Cucuringu", href: "https://scholar.google.com/citations?user=GFvVRzwAAAAJ&hl=en" }
        ],
        venue: "Finance Journal, 2026.07",
        links: [ { text: "code", href: "https://github.com/TSI-yoontae/Counterfactual-First-Passage-Learning-for-Stop-Loss-Decisions" }, ],
    },
    { 
        id: "[S]", 
        researchAreas: ["finance", "market"],
        title: "Portfolio Preference Elicitation in Institutional Crossing Markets", 
        authors: [ 
            { name: "Yoontae Hwang", isHighlight: true, affiliations: ["Pusan National University"] }
        ], 
        venue: "Optimization journal",
        links: [ { text: "paper", href: "https://arxiv.org/abs/2605.21409" }, { text: "code", href: "https://github.com/TSI-yoontae/Portfolio-Preference-Elicitation-in-Institutional-Crossing-Markets" }, ],
        topics: ["Portfolio Theory", "Optimization"] 
    },
    { id: "[S]", researchAreas: ["finance"], title: "Temporal Representation Learning for Stock Similarities and Its Applications in Investment Management", authors: [ { name: "Yoontae Hwang", isHighlight: true, affiliations: ["UNIST"] }, { name: "Stefan Zohren", href: "https://scholar.google.co.uk/citations?user=mtNQD-8AAAAJ&hl=en", affiliations: ["University of Oxford"] }, { name: "Yongjae Lee", href: "https://scholar.google.co.kr/citations?user=dAMXPRcAAAAJ&hl=ko", affiliations: ["UNIST"] }, ], venue: "Finance Journal, 2024.12", award: "Best Paper Award @the Korean Academic Society of Business Administration 2024", links: [ { text: "paper", href: "https://arxiv.org/abs/2407.13751" }, { text: "code", href: "https://github.com/Yoontae6719/SimStock-Representation-Model-for-Stock-Similarities" }, ], topics: ["Trading", "Portfolio Theory", "Deep Learning"] },
    { 
        id: "[S]", 
        researchAreas: ["dl"],
        title: "NavFormer: IGRF Forecasting in Moving Coordinate Frames", 
        authors: [ 
            { name: "Yoontae Hwang", isHighlight: true, affiliations: ["Pusan National University", "OAQ Co. Ltd.", "Arrakis Technologies Corp."] },
            { name: "Dongwoo Lee", href: "https://scholar.google.com/citations?user=Bo3kxuUAAAAJ&hl=en", affiliations: ["KAIST"] },
            { name: "Minseok Choi", affiliations: ["OAQ Co. Ltd.", "Arrakis Technologies Corp.", "KAIST"] },
            { name: "Yong Sup Ihn", affiliations: ["Agency for Defense Development"] },
            { name: "Daham Kim", href: "https://www.linkedin.com/in/daham-kim/", affiliations: ["OAQ Co. Ltd.", "Arrakis Technologies Corp."] },
            { name: "Deok-Young Lee", affiliations: ["OAQ Co. Ltd.", "Arrakis Technologies Corp.", "KAIST"] }
        ], 
        venue: "Submitted to Top AI Confernece",
        links: [ { text: "paper", href: "https://arxiv.org/pdf/2601.18800" } ], 
        topics: ["Time-Series Analysis", "AI in Science"]  
    },
];

window.TSI_Data.allPapers = [...window.TSI_Data.publications, ...window.TSI_Data.workingPapers];


window.TSI_Data.membersData = [
    { 
        name: "Prof. Yoontae Hwang", 
        koreanName: "황윤태", 
        englishName: "Yoontae Hwang",
        status: "Principal Investigator", 
        image: "./image_yoontae.png",
        email: "yoontae.hwang@pusan.ac.kr", 
        bio: `I am an Assistant Professor at the Graduate School of Data Science, Pusan National University, South Korea. Prior to this, I worked as a Postdoctoral Researcher at the University of Oxford under the Sejong Science Fellowship, collaborating with Professor Stefan Zohren. I received my Ph.D. in Industrial Engineering from UNIST in 2024, where I was advised by Professor Yongjae Lee. Guided by the belief that “Research is meaningful only when its insights leave the lab and change the world,” our laboratory not only submits its findings to the most prestigious journals and conferences but also pursues research capable of driving substantial real-world impact.`,
        links: { scholar: "https://scholar.google.co.kr/citations?user=sdbNclwAAAAJ&hl", linkedin: "https://www.linkedin.com/in/yoontae" },
        positions: [
            { title: "Assistant Professor (Tenure Track)", organization: "Pusan National University", period: "2026.09 – Present" },
            { title: "Committee Member", organization: "부산시 정보화위원회", period: "2026.12 – Present" },
            { title: "Advisor (Industry Position)", organization: "FinHorizons Foundation", period: "2026.10 – Present", href: "https://finhorizons.org/about" },
            { title: "Advisor (Industry Position)", organization: "OAQ", period: "Until 2026.02", href: "https://www.oaqcorp.com/ko.html" },
        ],
        awards: [
            { title: "Rising Scholar Award", year: 2025, organization: "Korean Academic Society of Business Administration" },
            { title: "Best Paper Award", year: 2024, organization: "Korean Academic Society of Business Administration" },
            { title: "Best Poster Award", year: 2024, organization: "UNIST AI Tech Workshop" },
            { title: "Commendation Award", year: 2020, organization: "Commissioner of Statistics Korea" },
        ]
    },
    { name: "정은기", englishName: "Eungi Jeong", status: "PhD Student" },
    { name: "윤동현", englishName: "Donghyun Yoon", status: "MS Student" },
    { name: "양승현", englishName: "Seunghyun Yang", status: "MS Student" },
    { name: "편재윤", englishName: "Jaeyoon Pyeon", status: "MS Student" },
    { name: "정승길", englishName: "Seunggil Jeong", status: "MS Student" },
    { name: "김태환", englishName: "Taehwan Kim", status: "MS Student" },
    { name: "김연주", englishName: "Yeonju Kim", status: "MS Student" },
    { name: "강지석", englishName: "Jiseok Kang", status: "MS Student" },
    { name: "김형철", englishName: "Hyeongcheol Kim", status: "MS Student" },
    { name: "박지수", englishName: "Jisoo Park", status: "MS Student" },
    { name: "박수혜", englishName: "Suhye Park", status: "MS Student" },
    { name: "박은지", englishName: "Eunji Park", status: "MS Student" },
    { name: "이종혁", englishName: "Jonghyeok Lee", status: "MS Student" },
    { name: "이승후", englishName: "Seunghu Lee", status: "MS Student" },
    { name: "서민걸", englishName: "Mingeol Seo", status: "MS Student" },
    { name: "백승민", englishName: "Seungmin Baek", status: "MS Student" },
];
