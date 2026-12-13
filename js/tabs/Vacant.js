const vacantProfileCopy = {
    en: {
        title: 'Preferred Profile (Updated October 2026)',
        introduction: 'We are looking for students with solid mathematics and programming skills. Demonstrated excellence or active participation in data-science competitions such as Dacon or Kaggle is highly valued. Achievements from the majority of domestic competitions and awards in South Korea are not considered.',
        policyTitle: 'Lab Admission & Graduation Policy',
        policies: [
            {
                id: 'admission',
                label: 'Prior Contact & Lab Admission',
                text: 'Prior contact with the advisor is mandatory before joining the lab. Applicants who have not contacted the advisor in advance cannot join the lab, regardless of whether they need financial support.',
            },
            {
                id: 'masters',
                label: 'M.S. Graduation',
                text: "Graduation may be extended beyond four semesters if the thesis does not meet the advisor's standards.",
            },
            {
                id: 'doctoral',
                label: 'Ph.D. & Integrated Ph.D. Graduation',
                text: 'A minimum of 4 publications is required to graduate. This total must consist of at least 2 top-tier AI conference papers, plus publications in the target journals listed below.',
            },
            {
                id: 'membership',
                label: 'Continued Lab Membership',
                text: 'Joining the lab does not guarantee continued supervision. Students are expected to demonstrate sustained initiative, ownership, and commitment to research. A student who shows insufficient research motivation or consistently fails to engage seriously in research may be required to find another advisor immediately, without prior warning.',
            },
        ],
        statusTitle: 'Current Status: All Regular Recruitment Closed',
        closedText: 'Recruitment for the Ph.D., MS-Ph.D. integrated, M.S., and internship programs is currently closed.',
        exceptionText: 'Exceptional consideration is limited to a small number of applicants with outstanding academic performance and demonstrated research ability. An accepted or published paper at a top-tier AI conference is required.',
        exceptionFundingText: 'Applicants who meet these criteria may receive additional research funding from the lab. Application emails from applicants who do not meet these criteria will not receive a reply.',
        doctoralStatus: 'Ph.D. / Integrated: Closed',
        mastersStatus: 'M.S. / Internships: Closed',
        exceptionStatus: 'Limited Review for Qualified Applicants',
    },
    ko: {
        title: '지원자 요건 및 안내 (2026년 10월 수정)',
        introduction: '수학과 프로그래밍 기초가 탄탄한 학생을 찾습니다. Dacon, Kaggle 등 데이터사이언스 경진대회의 참여 경험과 성과를 중요하게 평가합니다. 그 외 대부분의 국내 대회 수상 실적은 평가에 반영하지 않습니다.',
        policyTitle: '연구실 합류 및 졸업 기준',
        policies: [
            {
                id: 'admission',
                label: '사전 컨택 및 연구실 합류',
                text: '연구실 합류 전 지도교수와의 사전 컨택이 필수입니다. 재정 지원 필요 여부와 관계없이, 사전 컨택 없이 연구실에 합류할 수 없습니다.',
            },
            {
                id: 'masters',
                label: '석사 졸업',
                text: '학위논문이 지도교수의 기준에 미치지 못하면 수학 기간이 4학기를 초과할 수 있습니다.',
            },
            {
                id: 'doctoral',
                label: '박사·석박사통합 졸업',
                text: '최상위 AI 학회 논문 2편 이상과 아래 명시된 목표 학술지 논문을 포함해, 총 4편 이상의 논문이 필요합니다.',
            },
            {
                id: 'membership',
                label: '지도 및 연구실 소속 유지',
                text: '연구실 합류가 지속적인 지도를 보장하지는 않습니다. 학생은 연구를 주도적으로 수행하고 지속적으로 참여해야 합니다. 연구 의지가 부족하거나 성실한 연구 참여가 지속적으로 이루어지지 않을 경우, 사전 경고 없이 즉시 지도교수 변경을 요구받을 수 있습니다.',
            },
        ],
        statusTitle: '모집 현황: 모든 정규 모집 마감',
        closedText: '현재 박사, 석박사통합, 석사 및 인턴 과정의 정규 모집은 마감되었습니다.',
        exceptionText: '예외 검토는 학업 성적과 연구 역량이 뛰어난 소수의 지원자로 한정합니다. 최상위 AI 학회에 게재되었거나 게재가 확정된 논문 실적이 필수입니다.',
        exceptionFundingText: '해당 요건을 충족한 학생에게는 연구실 내 추가 연구비를 지원할 수 있습니다. 요건을 충족하지 않는 지원자의 지원 메일에는 회신하지 않습니다.',
        doctoralStatus: '박사 / 석박사통합: 마감',
        mastersStatus: '석사 / 인턴: 마감',
        exceptionStatus: '요건 충족자에 한해 예외 검토',
    },
};

const VacantPreferredProfileSection = () => {
    const [language, setLanguage] = React.useState(() => navigator.language.toLowerCase().startsWith('ko') ? 'ko' : 'en');
    const copy = vacantProfileCopy[language];
    return (
        <section className="content-section profile-section">
            <div className="section-heading">
                <div><p className="eyebrow" lang={language}>{language === 'ko' ? '지원 전 확인 사항' : 'Before you contact us'}</p><h2 lang={language}>{copy.title}</h2></div>
                <div className="filter-group language-switcher" role="group" aria-label="Preferred Profile language">
                    {[['en', 'English'], ['ko', '한국어']].map(([value, label]) =>
                        <FilterButton key={value} active={language === value} onClick={() => setLanguage(value)} lang={value} aria-controls="preferred-profile-content">{label}</FilterButton>)}
                </div>
            </div>
            <div id="preferred-profile-content" lang={language}>
                <div className="recruitment-status">
                    <p className="eyebrow">{language === 'ko' ? '모집 안내' : 'Recruitment update'}</p>
                    <h3>{copy.statusTitle}</h3><p>{copy.closedText}</p><p>{copy.exceptionText}</p><p>{copy.exceptionFundingText}</p>
                    <div className="status-tags"><span>{copy.doctoralStatus}</span><span>{copy.mastersStatus}</span><span>{copy.exceptionStatus}</span></div>
                </div>
                <p className="profile-introduction">{copy.introduction}</p>
                <h3 className="policy-heading">{copy.policyTitle}</h3>
                <div className="policy-list">{copy.policies.map((policy, index) =>
                    <article key={policy.id} className={'policy-item' + (index === 0 ? ' policy-essential' : '')}>
                        <span className="mono">0{index + 1}</span><div><h4>{policy.label}</h4><p>{policy.text}</p></div>
                    </article>)}
                </div>
            </div>
        </section>
    );
};

const AdmissionsSection = () => (
    <>
        <VacantPreferredProfileSection />
        <section className="philosophy-banner">
            <p className="eyebrow">Research philosophy</p>
            <blockquote>“Research is meaningful only when its insights leave the lab and change the world.”</blockquote>
            <div className="values-grid">{[
                ['Impact-driven', 'Start from concrete problems in finance and markets.'],
                ['Academically rigorous', 'Build methods and evidence that stand up to top-tier review.'],
                ['Open and collaborative', 'Share ideas, code, and results when possible.'],
            ].map(([title, body]) => <div key={title}><h3>{title}</h3><p>{body}</p></div>)}</div>
        </section>
        <section className="content-section">
            <SectionHeading title="Target journals & conferences" />
            <div className="venue-list">{[
                ['OR Journals', 'Management Science, Operations Research, European Journal of Operational Research, Annals of Operations Research, INFORMS Journal on Computing'],
                ['Finance & Forecasting', 'Quantitative Finance, Journal of Portfolio Management, Journal of Financial and Quantitative Analysis, Finance Research Letters, Journal of Banking and Finance, International Journal of Forecasting'],
                ['ML/DL', 'Journal of Machine Learning Research (JMLR), Transactions on Machine Learning Research (TMLR), Machine Learning, Neural Networks, Nature Machine Intelligence, IEEE Transactions on Pattern Analysis and Machine Intelligence (IEEE TPAMI), Pattern Recognition'],
                ['Scientific Computing', 'Nature Computational Science, SIAM Journal on Scientific Computing (SISC), SIAM Journal on Mathematics of Data Science (SIMODS)'],
                ['Top Conferences', 'KDD, NeurIPS, ICLR, ICML, EMNLP, ACL, AAAI, AISTATS, UAI'],
                ['AI in Finance', 'ACM International Conference on AI in Finance (ICAIF)'],
            ].map(([title, body]) => <div key={title}><h3>{title}</h3><p>{body}</p></div>)}</div>
            <p className="fine-print">When selecting publication venues, we prioritize academic prestige over quantitative rankings. This principle is especially crucial in AI, where numerical metrics such as JCR rankings do not always align with the most respected venues.</p>
        </section>
        <div className="inline-callout"><p>Prior contact with the advisor is required before joining.</p><a className="text-link" href="mailto:yoontae.hwang@pusan.ac.kr">Contact the advisor <ArrowIcon diagonal /></a></div>
    </>
);
