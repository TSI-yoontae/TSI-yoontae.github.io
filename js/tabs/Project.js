const projectRolesEn = {
    '연구책임자': 'Principal Investigator',
    '참여연구원(세부책임)': 'Participating Researcher (Subproject Lead)',
    '참여연구원': 'Participating Researcher',
};

const projectInstitutions = {
    krx: { name: '한국거래소 (KRX)', logo: 'funders/krx.gif', url: 'https://www.krx.co.kr/', banner: true },
    pnu: { name: '부산대학교 (PNU)', logo: 'funders/pnu.png', url: 'https://www.pusan.ac.kr/' },
    nrf: { name: '한국연구재단 (NRF)', logo: 'funders/nrf.svg', url: 'https://www.nrf.re.kr/' },
    kmfa: { name: '한국금융학회 (KMFA)', logo: 'funders/kmfa.png', url: 'https://kmfa.or.kr/' },
    nus: { name: 'National University of Singapore (NUS)', logo: 'funders/nus.jpg', url: 'https://nus.edu.sg/', lang: 'en', padded: true },
    bk21: { name: 'BK21 FOUR', logo: 'funders/bk21.png', url: 'https://bk21four.nrf.re.kr/', lang: 'en' },
    msit: { name: '과학기술정보통신부 (MSIT)', logo: 'funders/msit.svg', url: 'https://www.msit.go.kr/' },
};

window.TSI_Data.projects = [
    {
        title: '주식시장의 순환적 가격반응과 정보효율성에 관한 연구',
        titleEn: 'Cyclical Price Responses and Informational Efficiency in Stock Markets',
        year: 2026,
        role: '연구책임자',
        organization: '한국거래소 (KRX)',
        organizationEn: 'Korea Exchange',
        institutions: [projectInstitutions.krx],
        funding: '5,000,000 KRW',
        period: '2026.11.10 - 2027.11.05',
    },
    {
        title: '2026학년도 신진교수 지원사업',
        titleEn: 'Research Support for Early-Career Faculty, 2026 Academic Year',
        year: 2026,
        role: '연구책임자',
        organization: 'Pusan National University (국립대육성사업)',
        organizationEn: 'National University Development Project',
        institutions: [projectInstitutions.pnu],
        funding: '20,000,000 KRW',
        period: '2026.10 - Present',
    },
    {
        title: 'Limit Order Book (LOB)을 위한 파운데이션모델 개발 (with University of Oxford)',
        titleEn: 'Developing a Foundation Model for Limit Order Books',
        year: 2026,
        role: '연구책임자',
        organization: 'National Research Foundation of Korea (NRF)',
        institutions: [projectInstitutions.nrf],
        funding: '600,000,000 KRW',
        fundingMaximum: true,
        fundingYears: 3,
        period: '2026.09 - Present',
    },
    {
        title: '기업 공시자료의 한계가치에 관한 연구',
        titleEn: 'The Marginal Value of Corporate Disclosures',
        year: 2026,
        role: '연구책임자',
        organization: '한국금융학회',
        organizationEn: 'Korea Money and Finance Association',
        institutions: [projectInstitutions.kmfa],
        funding: '10,000,000 KRW',
        period: '2026.09 - Present',
    },
    {
        title: '글로벌데이터리더양성사업 (with National University of Singapore)',
        titleEn: 'Global Data Leader Training Program',
        year: 2026,
        role: '참여연구원(세부책임)',
        organization: 'National Research Foundation of Korea (NRF)',
        institutions: [projectInstitutions.nus, projectInstitutions.nrf],
        period: '2026.09 - Present',
    },
    {
        title: 'GLOW-AI 혁신인재양성 교육연구단',
        titleEn: 'GLOW-AI Education and Research Group for Innovative Talent Development',
        year: 2025,
        role: '참여연구원',
        organization: '4단계 BK21 사업',
        organizationEn: 'BK21 FOUR',
        institutions: [projectInstitutions.bk21],
        period: '2025.11 - Present',
    },
    {
        title: '지역산업 혁신을 위한 지역 수요 중심 데이터사이언스 융합인재 양성사업',
        titleEn: 'Interdisciplinary Data Science Training to Meet Regional Needs and Promote Industrial Innovation',
        year: 2025,
        role: '참여연구원',
        organization: '과학기술정보통신부 데이터사이언스융합인재양성',
        organizationEn: 'Ministry of Science and ICT (MSIT), Interdisciplinary Data Science Training Program',
        institutions: [projectInstitutions.msit],
        keywords: 'K-DS KDS 과기부',
        period: '2025.09 - Present',
    },
    {
        title: 'Sejong Science Fellowship (Overseas Track)',
        year: 2024,
        organization: 'National Research Foundation of Korea (NRF)',
        institutions: [projectInstitutions.nrf],
        funding: '70,000,000 KRW',
        period: '2024.09.01 - 2025.08.31',
    },
    {
        title: 'Ph.D. Fellowship',
        year: 2022,
        organization: 'National Research Foundation of Korea (NRF)',
        institutions: [projectInstitutions.nrf],
        funding: '40,000,000 KRW',
        period: '2022.06.01 - 2024.05.31',
    },
];

const getProjectStatus = (project, now = new Date()) => {
    const dates = (project.period || '').match(/\d{4}\.\d{2}(?:\.\d{2})?/g) || [];
    if (!dates.length) return 'Ongoing';
    const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' }).format(now).replaceAll('-', '.');
    const [start, end] = dates;
    if (start > today.slice(0, start.length)) return 'Upcoming';
    if (!/present|ongoing/i.test(project.period) && end && end < today.slice(0, end.length)) return 'Completed';
    return 'Ongoing';
};

const ProjectMeta = ({ label, translation, className }) => (
    <p className={className}>
        <span lang={/^[가-힣]/.test(label) ? 'ko' : undefined}>{label}</span>
        {translation && <span className="project-translation" lang="en">{translation}</span>}
    </p>
);

const ProjectEntry = ({ project, showStatus = false }) => {
    const status = getProjectStatus(project);
    const { institutions = [] } = project;
    const [start, end] = project.period.split(' - ');
    const collaboration = project.title.match(/\s*\(with (.+)\)$/);
    const title = collaboration ? project.title.slice(0, collaboration.index) : project.title;
    return <article className="project-entry" tabIndex="-1" data-record={project.title}>
        <div className="project-timing">
            <p className="project-period"><span>{start}</span><span>— {end}</span></p>
            {showStatus && <span className={'project-status status-' + status.toLowerCase()}>{status}</span>}
        </div>
        <div className="project-body">
            <h3 lang={/[가-힣]/.test(title) ? 'ko' : undefined}>{title}</h3>
            {project.titleEn && <p className="project-title-en project-translation" lang="en">{project.titleEn}</p>}
            {collaboration && <p className="project-collaboration">with {collaboration[1]}</p>}
            <ProjectMeta className="project-organization" label={project.organization} translation={project.organizationEn} />
            {project.role && <ProjectMeta className="project-role" label={project.role} translation={projectRolesEn[project.role]} />}
        </div>
        {(project.funding || institutions.length > 0) && <div className="project-funding">
            {project.funding && <>
                <div className="project-amount"><span className="project-currency">KRW</span><strong>{project.funding.replace(' KRW', '')}</strong></div>
                {project.fundingMaximum && <span className="project-funding-note">Maximum{project.fundingYears ? ' · ' + project.fundingYears + ' years' : ''}</span>}
            </>}
            {institutions.length > 0 && <div className="project-logos">
                {institutions.map(org => <a key={org.url} className="project-funder" href={org.url} target="_blank" rel="noopener noreferrer">
                    <img className={org.banner ? 'funder-banner' : org.padded ? 'funder-padded' : undefined}
                        src={org.logo} lang={org.lang || 'ko'} alt={org.name} />
                </a>)}
            </div>}
        </div>}
    </article>;
};

window.ProjectTabContent = () => {
    const projects = window.TSI_Data.projects || [];
    const [status, setStatus] = React.useState('All');
    const filtered = projects.filter(project => status === 'All' || getProjectStatus(project) === status);
    return (
        <>
            <PageIntro title="Research projects" />
            <div className="project-toolbar">
                <div className="filter-group" role="group" aria-label="Project status">{['All', 'Ongoing', 'Upcoming', 'Completed'].filter(item => item !== 'Upcoming' || projects.some(project => getProjectStatus(project) === item)).map(item =>
                    <FilterButton key={item} active={item === status} onClick={() => setStatus(item)}>{item}</FilterButton>)}</div>
                <p className="count-label" role="status">{filtered.length} {filtered.length === 1 ? 'project' : 'projects'}</p>
            </div>
            <div className="project-column-headings" aria-hidden="true"><span>Period</span><span>Research project</span><span>Funding &amp; partners</span></div>
            <div className="project-list">{filtered.map(project => <ProjectEntry key={project.title} project={project} showStatus />)}</div>
            {!filtered.length && <EmptyState>No projects are listed in this category.</EmptyState>}
        </>
    );
};
