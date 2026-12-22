const navigation = [
    ['home', 'Home'], ['publications', 'Publications'], ['project', 'Projects'],
    ['members', 'Members'], ['teaching', 'Teaching'], ['year-in-review', 'Year in Review'], ['for-students', 'For Students'],
];
const pageLabels = new Map([...navigation, ['news', 'Press coverage']]);
const legacyRoutes = new Map([
    ['vacant', ['for-students', 'admissions']],
    ['research-explorer', ['publications']],
]);

const readLocation = () => {
    const [candidate, query = ''] = window.location.hash.slice(1).split('?');
    const [route, legacySection] = legacyRoutes.get(candidate) || [candidate];
    const params = new URLSearchParams(query);
    const section = legacySection || params.get('section');
    const tab = route === 'for-students' && section === 'teaching' ? 'teaching' : route;
    return {
        tab: pageLabels.has(tab) ? tab : 'home',
        query: params.get('q') || '',
        area: params.get('area') || '',
        focus: params.get('focus') || '',
        studentSection: section,
    };
};

const Wordmark = () => <a className="brand" href="#home" aria-label="TSI Lab home">
    <svg aria-hidden="true" width="43" height="38" viewBox="0 0 43 38" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round">
        <path d="M3 21v5m6-12v16m6-23v22m6-19v13m6-8v15m6-21v16m6-21v12"/>
    </svg>TSI Lab
</a>;
const Header = ({tab, studentSection}) => {
    const [menuOpen, setMenuOpen] = React.useState(false);
    const [submenu, setSubmenu] = React.useState(null);
    const menuRef = React.useRef(null);
    const headerRef = React.useRef(null);
    const close = () => { setMenuOpen(false); setSubmenu(null); };
    const toggle = id => setSubmenu(open => open === id ? null : id);
    React.useEffect(() => {
        if (!menuOpen && !submenu) return;
        const trigger = headerRef.current.querySelector('.nav-disclosure button[aria-expanded="true"]');
        const escape = event => {
            if (event.key !== 'Escape') return;
            if (submenu) {
                trigger?.focus();
                setSubmenu(null);
            } else {
                setMenuOpen(false);
                menuRef.current?.focus();
            }
        };
        const outside = event => {
            if (!headerRef.current?.contains(event.target)) close();
            // A mobile submenu shifts the rows below it. Leave the tapped row in place until click.
            else if (trigger && !trigger.parentElement.contains(event.target)
                && (!menuOpen || (event.type === 'focusin' && event.target.matches(':focus-visible')))) setSubmenu(null);
        };
        document.addEventListener('keydown', escape);
        document.addEventListener('pointerdown', outside);
        document.addEventListener('focusin', outside);
        window.addEventListener('hashchange', close);
        return () => {
            document.removeEventListener('keydown', escape);
            document.removeEventListener('pointerdown', outside);
            document.removeEventListener('focusin', outside);
            window.removeEventListener('hashchange', close);
        };
    }, [menuOpen,submenu]);
    return <header className="site-header" ref={headerRef}>
        <div className="header-inner">
            <Wordmark />
            <button type="button" ref={menuRef} className="menu-button" aria-expanded={menuOpen} aria-label={menuOpen?'Close menu':'Open menu'} aria-controls="main-navigation" onClick={() => menuOpen ? close() : setMenuOpen(true)}>
                <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d={menuOpen?'M5 5l14 14M19 5L5 19':'M3 5h18M3 12h18M3 19h18'}/></svg>
            </button>
            <nav id="main-navigation" aria-label="Main navigation" className={'main-nav' + (menuOpen ? ' is-open' : '')}>
                {navigation.map(([id, label]) => {
                    const current = tab === id;
                    const open = submenu === id;
                    if (id === 'publications') return (
                        <div key={id} className={'nav-disclosure publication-disclosure' + (current || tab === 'news' ? ' current' : '')}>
                            <a href="#publications" aria-current={current ? 'page' : undefined} onClick={close}>{label}</a>
                            <button type="button" aria-label="Publications menu" aria-expanded={open} aria-controls="publication-links" onClick={()=>toggle(id)}><ChevronDown /></button>
                            <div className="nav-links" id="publication-links" hidden={!open}>
                                <a href="#publications" onClick={close}>All publications</a>
                                <a href="#news" aria-current={tab === 'news' ? 'page' : undefined} onClick={close}>Press coverage</a>
                            </div>
                        </div>
                    );
                    if (id === 'for-students') return (
                        <div key={id} className="nav-disclosure student-disclosure">
                            <button type="button" onClick={()=>toggle(id)} aria-expanded={open} aria-controls="student-links" className={current?'current':''}>{label}<ChevronDown /></button>
                            <div className="nav-links" id="student-links" hidden={!open}>
                                <a href="#for-students?section=admissions" aria-current={current && studentSection === 'admissions' ? 'page' : undefined} onClick={close}>Admissions <span lang="ko">지원 안내</span></a>
                                <a href="#for-students" aria-current={current && studentSection !== 'admissions' ? 'page' : undefined} onClick={close}>Reading list</a>
                            </div>
                        </div>
                    );
                    return <a key={id} href={'#' + id} aria-current={current ? 'page' : undefined} onClick={close}>{label}</a>;
                })}
            </nav>
            <div className="site-find"><SiteSearch onOpen={close} /></div>
        </div>
    </header>;
};

const App = () => {
    const [location, setLocation] = React.useState(readLocation);
    const mainRef = React.useRef(null);
    React.useEffect(() => {
        const navigate = () => {
            setLocation(previous => ({...readLocation(), visit: (previous.visit || 0) + 1}));
            window.scrollTo({ top: 0, behavior: 'instant' });
            mainRef.current?.focus({ preventScroll: true });
        };
        const revisit = event => {
            if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            const href = event.target.closest?.('a')?.getAttribute('href');
            if (href && href === window.location.hash) {
                event.preventDefault();
                navigate();
            }
        };
        window.addEventListener('hashchange', navigate);
        document.addEventListener('click', revisit);
        return () => {
            window.removeEventListener('hashchange', navigate);
            document.removeEventListener('click', revisit);
        };
    }, []);
    React.useLayoutEffect(() => {
        const root = mainRef.current;
        const record = location.focus && Array.from(root.querySelectorAll('[data-record]'))
            .find(item => item.dataset.record === location.focus);
        if (!record) return;
        record.classList.add('record-match');
        record.focus({preventScroll:true});
        record.scrollIntoView({block:'center', behavior:'instant'});
        return () => record.classList.remove('record-match');
    }, [location]);
    React.useEffect(() => {
        const label = pageLabels.get(location.tab);
        document.title = (location.tab === 'home' ? 'Time Series Intelligence' : label) + ' | TSI Lab';
    }, [location.tab]);
    const content = {
        home: <window.HomeTabContent />,
        members: <window.MembersTabContent />,
        publications: <window.PublicationsTabContent initialQuery={location.query} initialArea={location.area} />,
        project: <window.ProjectTabContent key={location.focus} />,
        teaching: <window.TeachingTabContent />,
        news: <window.NewsTabContent />,
        'for-students': <window.ForStudentsTabContent section={location.studentSection} />,
        'year-in-review': <window.YearInReviewTabContent />,
    };
    return <>
        <a className="skip-link" href="#main-content" onClick={event => { event.preventDefault(); mainRef.current?.focus(); }}>Skip to content</a>
        <Header tab={location.tab} studentSection={location.studentSection} />
        <main id="main-content" ref={mainRef} tabIndex="-1" className="site-main">
            <div key={location.visit || 0} className="page-enter" data-page={location.tab}>{content[location.tab]}</div>
        </main>
        <footer className="site-footer">
            <div className="lab-width">
                <div className="end-row">
                    <div><Wordmark /><p>Graduate School of Data Science<br/>Pusan National University · Busan, South Korea</p></div>
                    <div><h2>Research inquiries</h2><a href="#members">Prof. Yoontae Hwang</a><a href="mailto:yoontae.hwang@pusan.ac.kr">yoontae.hwang@pusan.ac.kr <ArrowIcon diagonal /></a></div>
                    <div><h2>Resources</h2><a href="#for-students">Reading list</a><a href="#teaching">Teaching</a></div>
                    <div><h2>Lab</h2><a href="#news">Press coverage</a><a href="#year-in-review">Year in Review</a></div>
                </div>
                <div className="lab-credits"><span>© {new Date().getFullYear()} Time Series Intelligence Lab</span><a href="#main-content" onClick={event=>{event.preventDefault();window.scrollTo(0,0);mainRef.current?.focus({preventScroll:true})}}>Back to top ↑</a></div>
            </div>
        </footer>
    </>;
};
createRoot(document.getElementById('root')).render(<App />);
