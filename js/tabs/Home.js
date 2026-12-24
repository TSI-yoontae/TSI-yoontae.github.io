const selectedHomePapers = [
    { id: '[C15]', venue: 'ICML', year: 2026, extraLinks: [{ text: 'KIC seminar', href: 'ppt/KIC.pdf' }] },
    { id: '[C17]', venue: 'NeurIPS', year: 2026 },
    { id: '[J8]', venue: 'ESWA', year: 2026 },
    { id: '[C3]', venue: 'AAAI', year: 2025 },
];
const researchDirections = [
    {
        id: 'finance', label: 'AI in Finance',
        description: 'We study how financial forecasts can improve investment decisions.',
        keywords: ['Time Series Analysis', 'Portfolio Optimization', 'Decision Focused Learning'],
    },
    {
        id: 'market', label: 'Market Intelligence',
        description: 'We study how order flow and liquidity shape short-term price movements.',
        keywords: ['Limit Order Book', 'Financial World Models', 'System 3'],
    },
    {
        id: 'agents', label: 'AI Agents',
        description: 'We build and evaluate AI agents that reason together and test scientific ideas.',
        keywords: ['Multi-Agent Coordination', 'AI for Scientific Discovery'],
    },
    {
        id: 'dl', label: 'DL Methods & Applications',
        description: 'We develop deep learning methods for structured data and explore applications in scientific sensing and forecasting.',
        keywords: ['Graph & Tabular Learning', 'Time Series Understanding', 'AI for Science'],
    },
];
const paperAreaLabels = paper => researchDirections
    .filter(area => paper.researchAreas?.includes(area.id))
    .map(area => area.label);

// Illustrative paths, order depth, agent connections and latent-space clusters.
const AreaPoint = ({ x, y, r }) => <>
    <circle cx={x} cy={y} r={r + 3} fill="var(--lab-copper)" opacity=".13"/>
    <circle cx={x} cy={y} r={r} fill="var(--lab-copper)" stroke="var(--lab-ink)" strokeWidth="1.7"/>
</>;

const FinanceArt = () => <>
    {Array.from({ length: 32 }, (_, i) => {
        const k = (i - 16) / 16;
        const group = Math.floor(i / 11);
        const d = `M5 ${122+k*20} C52 ${100+k*14} 51 ${37-k*28} 108 ${79+k*11}
            S178 ${113-k*26} 213 ${73-k*19} S270 ${13+k*11} 303 ${45+k*32}
            S340 ${60+group*30} 367 ${20+group*52}`;
        return <path key={i} d={d} fill="none" stroke={k === 0 ? "var(--lab-ink)" : "currentColor"} strokeWidth={k === 0 ? 2.6 : 1}
            opacity={k === 0 ? 1 : .18 + Math.abs(k) * .18}/>;
    })}
    <AreaPoint x={108} y={79} r={3.4}/><AreaPoint x={213} y={73} r={3.4}/>
    {[20,72,124].map(y => <AreaPoint key={y} x={367} y={y} r={3}/>)}
</>;

const BookDepth = ({ path, x, y, mirror }) => <g transform={mirror ? 'translate(372 0) scale(-1 1)' : undefined}>
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={path} fill="none" stroke="currentColor"
        strokeWidth="1.15" opacity={.14 + i * .011} transform={`translate(${i*.36} ${i*3.8}) scale(1 ${1-i*.023})`}/>)}
    <path d={path + ' V150 H10Z'} fill="currentColor" opacity=".19"/>
    <path d={path} stroke="var(--lab-ink)" strokeWidth="2.5" fill="none"/>
    <AreaPoint x={x} y={y} r={3.6}/>
</g>;

const MarketArt = () => <>
    <BookDepth x={69} y={68} path="M10 21H25V30H36V32H50V55H63V57H69V68H88V71H103V99H117V102H132V116H140V118H157V134H176V145"/>
    <BookDepth x={91} y={82} mirror path="M10 12H35V22H51V47H67V52H75V59H91V82H100V85H116V92H122V113H144V119H151V128H160V141H176V145"/>
    <line x1="186" x2="186" y1="10" y2="150" stroke="currentColor" opacity=".47" strokeDasharray="4 4"/>
    <AreaPoint x={186} y={145} r={4}/>
</>;

const agentColumns = [
    [17, [81]], [96, [27,81,136]], [194, [13,58,110,150]], [275, [42,120]], [354, [81]],
];
const AgentsArt = () => <>
    {agentColumns.slice(0,-1).map(([x, rows], i) => {
        const [nextX, nextRows] = agentColumns[i+1];
        const mid = (x + nextX) / 2;
        return rows.map((y,j) => nextRows.map((nextY,k) => {
            const emphasized = j === k || nextRows.length === 1;
            return <path key={`${x}-${j}-${k}`} d={`M${x} ${y} C${mid} ${y} ${mid} ${nextY} ${nextX} ${nextY}`}
                fill="none" stroke="var(--lab-ink)" strokeWidth={emphasized ? 2 : 1.12} opacity={emphasized ? .84 : .27}/>;
        }));
    })}
    {agentColumns.map(([x, rows]) => rows.map(y =>
        <AreaPoint key={`${x}-${y}`} x={x} y={y} r={rows.length === 1 ? 8 : 5}/>))}
</>;

const latentClusters = [
    { x: 72, y: 94, angle: -30, rx: 65, ry: 38 },
    { x: 186, y: 48, angle: 15, rx: 59, ry: 35 },
    { x: 288, y: 106, angle: -20, rx: 71, ry: 44 },
];
const DeepLearningArt = () => <>
    {latentClusters.map(({x,y,angle,rx,ry}, cluster) =>
        <g key={x} transform={`translate(${x} ${y}) rotate(${angle})`}>
            <ellipse rx={rx} ry={ry} fill="currentColor" fillOpacity=".06" stroke="var(--lab-ink)" strokeOpacity=".3"/>
            <ellipse rx={rx*.7} ry={ry*.7} fill="currentColor" fillOpacity=".08" stroke="var(--lab-ink)" strokeOpacity=".36"/>
            {Array.from({length: 27}, (_, i) => {
                // Deterministic positions keep the illustration stable across renders.
                const theta = i * 2.4 + cluster;
                const radius = .21 + i / 33 + .12 * Math.sin(i * 3.7 + cluster);
                return <circle key={i} cx={Math.cos(theta) * rx * radius} cy={Math.sin(theta) * ry * radius}
                    r={i % 3 === 0 ? 3.2 : 2.3} fill={i % 3 === 0 ? "currentColor" : "var(--lab-ink)"} opacity={1 - .55 * radius}/>;
            })}
            <AreaPoint x={0} y={0} r={5.5}/>
        </g>)}
</>;

const areaArtwork = { finance: FinanceArt, market: MarketArt, agents: AgentsArt, dl: DeepLearningArt };
const AreaMark = ({id}) => {
    const Artwork = areaArtwork[id];
    return <svg viewBox="0 0 372 168" width="372" height="168" aria-hidden="true">
        <defs><pattern id={'area-dots-' + id} width="13" height="13" patternUnits="userSpaceOnUse">
            <circle cx="3" cy="3" r=".85" fill="var(--lab-ink)" opacity=".13"/>
        </pattern></defs>
        <rect x="4" y="3" width="364" height="157" fill={`url(#area-dots-${id})`}/>
        <Artwork/>
    </svg>;
};

const HomeIntro = () => <section className="intro-field" aria-labelledby="page-title">
    <div className="lab-width hero-inner">
        <div className="intro-copy">
            <p className="affiliation-line"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 9h20V7L12 2 2 7zm0 12h20M4 18.5h16M5 11v5M9.7 11v5M14.3 11v5M19 11v5"/></svg>Pusan National University<span>Graduate School of Data Science</span></p>
            <h1 id="page-title" tabIndex="-1">Time Series<br/>Intelligence Lab</h1>
            <p className="intro-summary">We use AI to study financial time series, model markets, and guide investment decisions.</p>
            <div className="intro-actions">
                <a className="lab-action" href="#publications">Explore publications <ArrowIcon /></a>
                <a className="team-link" href="#members">Meet the team <ArrowIcon /></a>
            </div>
        </div>
        <div className="lab-visual"><SignalField /></div>
    </div>
</section>;

const LabHeading = ({title, children}) => <div className="lab-heading"><h2>{title}</h2>{children}</div>;
const HomeResearchTopics = () => <section className="lab-width topic-section">
    <LabHeading title="Research areas"><a href="#project">View projects <ArrowIcon /></a></LabHeading>
    <div className="area-columns">{researchDirections.map(topic =>
        <a className="area-link" href={'#publications?area=' + topic.id} key={topic.id} data-record={topic.id}>
            <div className="area-art"><AreaMark id={topic.id}/></div>
            <h3>{topic.label} <ArrowIcon /></h3>
            <p>{topic.description}</p>
            <ul className="area-keywords">{topic.keywords.map(word => <li key={word}>{word}</li>)}</ul>
            <span className="sr-only">Browse related papers</span>
        </a>)}
    </div>
</section>;

const SelectedPapersSection = () => {
    const papers = selectedHomePapers.map(selection => {
        const paper = window.TSI_Data.publications.find(paper => paper.id === selection.id);
        return paper && { ...paper, selection, links: [...paper.links, ...(selection.extraLinks || [])] };
    }).filter(Boolean);
    return <section className="paper-feature">
        <div className="lab-width">
            <LabHeading title="Selected publications"><a href="#publications">All publications <ArrowIcon /></a></LabHeading>
            <div className="paper-rows">{papers.map(paper => <article key={paper.id} className="paper-row">
                <div className="paper-label">
                    <div><span>{paper.selection.venue}</span> {paper.selection.year}</div>
                    <PublicationIcon venue={paper.venue} kind={getPublicationKind(paper.id)} />
                </div>
                <div className="paper-center"><h3><a href={paper.links[0].href} target="_blank" rel="noopener noreferrer">{paper.title}</a></h3>
                    <p className="paper-names">{paper.authors.map((author, index) => (
                        <React.Fragment key={author.name + index}>
                            {index > 0 && ', '}<PublicationAuthorName author={author} link={false} />
                        </React.Fragment>
                    ))}</p></div>
                <ResourceLinks links={paper.links}/>
            </article>)}</div>
        </div>
    </section>;
};

const updateTabs = [
    {id:'all',label:'All'}, {id:'publication',label:'Publications'}, {id:'funding',label:'Funding'}, {id:'news',label:'Lab news'},
];
const getUpdateTab = category => category === 'Publications' ? 'publication' : category === 'Funding' ? 'funding' : 'news';
const UpdatesPanel = ({ tabId, updates, selected }) => {
    const [expanded, setExpanded] = React.useState(false);
    const visibleUpdates = expanded ? updates : updates.slice(0, 5);
    const listId = 'lab-updates-' + tabId;
    return <div className="lab-panel" id={'updates-panel-' + tabId} role="tabpanel"
        aria-labelledby={'updates-tab-' + tabId} tabIndex={0} hidden={!selected}>
        {!updates.length && <p>No updates in this category yet.</p>}
        <ul id={listId}>
            {visibleUpdates.map(item => <li className="lab-item" key={item.title}>
                <NewsDate date={item.date}/><span>{item.category}</span>
                <div>
                    <h3>{item.link ? <a href={item.link}>{item.title} <ArrowIcon diagonal={!item.link.startsWith('#')} /></a> : item.title}</h3>
                    {item.detail && <p lang={/^[가-힣]/.test(item.detail) ? 'ko' : undefined}>{item.detail}
                    {item.source && <> <a href={item.source} target="_blank" rel="noopener noreferrer">{item.sourceLabel}</a></>}</p>}
                </div>
            </li>)}
        </ul>
        {updates.length > 5 && <button type="button" className="lab-expand" aria-expanded={expanded} aria-controls={listId}
            onClick={() => setExpanded(value => !value)}>
            {expanded ? 'Show fewer updates' : 'Show older updates'}<span aria-hidden="true">{expanded ? '−' : '+'}</span>
        </button>}
    </div>;
};

const NewsSection = () => {
    const [selected, setSelected] = React.useState(updateTabs[0].id);
    const sortedUpdates = [...window.TSI_Data.news].sort((a, b) => b.date.localeCompare(a.date));
    const selectByKey = (event, index) => {
        const count = updateTabs.length;
        const next = { ArrowLeft: (index + count - 1) % count, ArrowRight: (index + 1) % count, Home: 0, End: count - 1 }[event.key];
        if (!Number.isInteger(next)) return;
        event.preventDefault();
        const tabId = updateTabs[next].id;
        setSelected(tabId);
        document.getElementById('updates-tab-' + tabId)?.focus();
    };
    return <section className="lab-width lab-feed">
        <LabHeading title="Latest updates"><a href="#news">Press coverage <ArrowIcon /></a></LabHeading>
        <div className="lab-tabs" role="tablist" aria-label="Latest updates categories">
            {updateTabs.map((tab, index) => <button key={tab.id} type="button" role="tab" id={'updates-tab-' + tab.id}
                aria-selected={tab.id === selected} aria-controls={'updates-panel-' + tab.id} tabIndex={tab.id === selected ? 0 : -1}
                onClick={() => setSelected(tab.id)} onKeyDown={event => selectByKey(event, index)}>{tab.label}</button>)}
        </div>
        {updateTabs.map(tab => <UpdatesPanel key={tab.id} tabId={tab.id} selected={tab.id === selected}
            updates={sortedUpdates.filter(item => tab.id === 'all'|| getUpdateTab(item.category) === tab.id)} />)}
    </section>;
};

window.HomeTabContent = () => <div className="lab-home">
    <HomeIntro /><HomeResearchTopics /><SelectedPapersSection /><NewsSection />
    <aside className="lab-width student-notice"><div><h2>Prospective students</h2>
        <p>Regular recruitment is closed. See the guidelines for exceptions.</p></div>
        <a className="team-link" href="#for-students?section=admissions">Admissions <span lang="ko">지원 안내</span> <ArrowIcon /></a>
    </aside>
</div>;
