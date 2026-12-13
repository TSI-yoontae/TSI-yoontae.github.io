const selectedHomePapers = [
    { id: '[C15]', venue: 'ICML', year: 2026, extraLinks: [{ text: 'KIC seminar', href: 'ppt/KIC.pdf' }] },
    { id: '[C17]', venue: 'NeurIPS', year: 2026 },
    { id: '[J8]', venue: 'ESWA', year: 2026 },
    { id: '[C3]', venue: 'AAAI', year: 2025 },
];
const researchDirections = [
    {
        id: 'finance', label: 'AI in Finance', query: 'Portfolio',
        description: 'We study how financial forecasts can improve investment decisions.',
        keywords: ['Time Series Analysis', 'Portfolio Optimization', 'Decision Focused Learning'],
    },
    {
        id: 'market', label: 'Market Intelligence', query: 'Limit Order Book',
        description: 'We study how order flow and liquidity shape short-term price movements.',
        keywords: ['Limit Order Book', 'Financial World Models', 'System 3'],
    },
    {
        id: 'agents', label: 'AI Agents', query: 'LLM',
        description: 'We build and evaluate AI agents that reason together and test scientific ideas.',
        keywords: ['Multi-Agent Coordination', 'AI for Scientific Discovery'],
    },
];

const AreaMark = ({id}) => <svg viewBox="0 0 60 50" width="60" height="50" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    {id==='finance' ? <>
        <path fill="#e5efff" stroke="none" d="M3 36 14 23 24 29 38 13 45 18 55 6 55 43H3Z"/>
        <path d="M4 36 14 23 24 29 38 13 45 18 55 6M47 6H55V14" strokeWidth="2.1"/>
        {[5,10,15,20,25,30,35,40,45,50,55].map((x,i)=><path key={x} d={'M'+x+' 43V'+[42,38,31,34,36,30,25,21,26,21,16][i]} opacity={.34+.04*i} strokeWidth="2"/>)}
    </> : id==='market' ? <>
        {[0,1,2].map(i=><path key={i} transform={'translate(0 '+(10*i)+')'} d="M3 14 29 2 55 14 29 26Z" fill={['#eef5ff','#dbeaff','#cbdfff'][i]} strokeWidth="1.65" />).reverse()}
        <path opacity=".57" d="M12 18 38 6M21 22 47 10M12 10 38 22M21 6 47 18" strokeWidth="1.2"/>
    </> : <>
        <path d="M9 14 29 5 50 14 48 37 26 44 7 35ZM9 14 48 37 29 5 26 44 50 14 7 35Z" opacity=".72"/>
        {[[9,14],[29,5],[50,14],[48,37],[26,44],[7,35]].map(([x,y],i)=><circle key={x} cx={x} cy={y} r="3.8" fill={i%2===0?'#e1edff':'#fff'}/>)}
        <circle cx="28" cy="25" r="5.4" fill="currentColor" stroke="white" strokeWidth="1.75"/>
    </>}
</svg>;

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
        <a className="area-link" href={'#publications?q=' + encodeURIComponent(topic.query)} key={topic.id} data-record={topic.id}>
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
                <div className="paper-label"><span>{paper.selection.venue}</span> {paper.selection.year}</div>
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
                    {item.source && <> <a href={item.source}>Conference results</a></>}</p>}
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
