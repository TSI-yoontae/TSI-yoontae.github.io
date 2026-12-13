window.TSI_Data.projects = [
    {
        title: '주식시장의 순환적 가격반응과 정보효율성에 관한 연구',
        year: 2026,
        role: '연구책임자',
        organization: '한국거래소 (KRX)',
        funding: '5,000,000 KRW',
        period: '2026.11.10 - 2027.11.05',
    },
    {
        title: '2026학년도 신진교수 지원사업',
        year: 2026,
        role: '연구책임자',
        organization: 'Pusan National University (국립대육성사업)',
        funding: '20,000,000 KRW',
        period: '2026.10 - Present',
    },
    {
        title: 'Limit Order Book (LOB)을 위한 파운데이션모델 개발 (with University of Oxford)',
        year: 2026,
        role: '연구책임자',
        organization: 'National Research Foundation of Korea (NRF)',
        funding: '600,000,000 KRW',
        fundingMaximum: true,
        fundingYears: 3,
        period: '2026.09 - Present',
    },
    {
        title: '기업 공시자료의 한계가치에 관한 연구',
        year: 2026,
        role: '연구책임자',
        organization: '한국금융학회',
        funding: '10,000,000 KRW',
        period: '2026.09 - Present',
    },
    {
        title: '글로벌데이터리더양성사업 (with National University of Singapore)',
        year: 2026,
        role: '참여연구원(세부책임)',
        organization: 'National Research Foundation of Korea (NRF)',
        period: '2026.09 - Present',
    },
    {
        title: 'GLOW-AI 혁신인재양성 교육연구단',
        year: 2025,
        role: '참여연구원',
        organization: '4단계 BK21 사업',
        period: '2025.11 - Present',
    },
    {
        title: '지역산업 혁신을 위한 지역 수요 중심 데이터사이언스 융합인재 양성사업',
        year: 2025,
        role: '참여연구원',
        organization: '과학기술정보통신부 데이터사이언스융합인재양성',
        period: '2025.09 - Present',
    },
    {
        title: 'Sejong Science Fellowship (Oversea Track)',
        year: 2024,
        organization: 'National Research Foundation of Korea (NRF)',
        funding: '70,000,000 KRW',
        period: '2024.09.01 - 2025.08.31',
    },
    {
        title: 'Ph.D. Fellowship',
        year: 2022,
        organization: 'National Research Foundation of Korea (NRF)',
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

const ProjectEntry = ({ project, showStatus = false }) => {
    const status = getProjectStatus(project);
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
            {collaboration && <p className="project-collaboration">with {collaboration[1]}</p>}
            <p className="project-organization" lang={/^[가-힣]/.test(project.organization) ? 'ko' : undefined}>{project.organization}</p>
            {project.role && <p className="project-role" lang="ko">{project.role}</p>}
        </div>
        {project.funding && <div className="project-funding">
            <div className="project-amount"><span className="project-currency">KRW</span><strong>{project.funding.replace(' KRW', '')}</strong></div>
            {project.fundingMaximum && <span className="project-funding-note">Maximum{project.fundingYears ? ' · ' + project.fundingYears + ' years' : ''}</span>}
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
            <div className="project-column-headings" aria-hidden="true"><span>Period</span><span>Research project</span><span>Funding</span></div>
            <div className="project-list">{filtered.map(project => <ProjectEntry key={project.title} project={project} showStatus />)}</div>
            {!filtered.length && <EmptyState>No projects are listed in this category.</EmptyState>}
        </>
    );
};
