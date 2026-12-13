const labSearchText = text => text.normalize('NFKC').toLowerCase().replace(/[\s.\-–—]+/g, ' ').trim();
// The presentation type "oral" must not match the last four letters of "temporal".
const matchesSearchTerm = (text, word) => word === 'oral' ? /\boral\b/.test(text) : text.includes(word);

const labSearchIndex = () => {
    const { publications, workingPapers, membersData, projects, press } = window.TSI_Data;
    const pages = [
        ['Publications', '#publications', 'papers journals conferences working papers research archive 논문 학술지 학회 연구실적'],
        ['Research projects', '#project', 'funding grants collaboration 프로젝트 연구과제 연구비 산학협력'],
        ['Members', '#members', 'team people faculty researchers students 구성원 연구진 연구원 학생 교수'],
        ['Admissions', '#for-students?section=admissions', 'for students guidelines join apply recruitment internship graduation policy contact phd m s 입학 모집 지원 인턴 컨택 석사 박사 대학원 졸업 지원자 요건 사전 연락'],
        ['Press coverage', '#news', 'news media 언론 보도 소식 뉴스'],
        ['Year in Review', '#year-in-review', 'annual report record statistics 연간 성과 실적 통계'],
        ['Reading list', '#for-students', 'for students books resources reference 학생 추천도서 자료 도서'],
        ['Teaching', '#for-students?section=teaching', 'for students classes courses lectures 강의 수업 교과목'],
        ['Home', '#home', 'TSI Lab time series intelligence Pusan National University research areas updates 부산대학교 연구실 소개 연구분야'],
    ];
    const papers = [...publications, ...workingPapers].map(paper => {
        // Working papers share [W] and [S] IDs. Use their titles for an exact archive search.
        const working = workingPapers.includes(paper);
        return {
            title: paper.title,
            href: '#publications?q=' + encodeURIComponent(working ? paper.title : paper.id),
            note: working ? 'Working paper' : paper.venue,
            keywords: [paper.id, paper.venue, paper.presentation, paper.award, getPublicationMetrics(paper).find(item => item.inlineRate)?.inlineRate,
                ...paperAreaLabels(paper), ...(paper.topics || []),
                ...(paper.authors || []).flatMap(author => [author.name, ...(author.affiliations || [])])].join(' '),
        };
    });
    return [
        ['Pages', pages.map(([title, href, keywords]) => ({ title, href, keywords }))],
        ['Research areas', researchDirections.map(area => ({
            title: area.label, note: area.keywords.join(' · '), href: '#home?focus=' + area.id,
        }))],
        ['Members', membersData.filter(member => member.name !== 'TBD').map(member => ({
            title: [member.koreanName || member.name, member.englishName].filter(Boolean).join(' · '),
            href: '#members?focus=' + encodeURIComponent(member.englishName || member.name), note: member.status,
            keywords: [member.name, member.email, member.status === 'Principal Investigator' ? 'PI advisor professor 교수 지도교수' : '',
                ...(member.positions || []).map(role => role.title + ' ' + role.organization)].join(' '),
        }))],
        ['Papers', papers],
        ['Projects', projects.map(project => ({
            title: project.title, href: '#project?focus=' + encodeURIComponent(project.title), note: project.titleEn || project.organization,
            keywords: [project.period, project.role, projectRolesEn[project.role], project.organization, project.organizationEn,
                project.keywords, ...(project.institutions || []).map(org => org.name)].join(' '),
        }))],
        ['Teaching', teachingEngagements.map(entry => ({
            title: entry.title, href: '#for-students?section=teaching&focus=' + entry.id,
            note: [entry.category, entry.institution, entry.term, entry.duration].filter(Boolean).join(' · '),
            keywords: [entry.role, entry.keywords].join(' '),
        }))],
        ['Press coverage', press.map(item => ({ title: item.title, href: '#news?focus=' + encodeURIComponent(item.title), note: item.outlet, keywords: item.date }))],
    ].map(([name, items]) => ({
        name, items: items.map(item => ({ ...item, text: labSearchText([item.title, item.note, item.keywords].join(' ')) })),
    }));
};

const LabSearchIcon = () => (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <circle cx="10.5" cy="10.5" r="7.4" /><path d="m16 16 5 5" />
    </svg>
);

const LabSearchGroup = ({ name, items, onNavigate }) => {
    const [expanded, setExpanded] = React.useState(false);
    const limit = name === 'Quick links' ? items.length : 5;
    return <section className="lab-search-group">
        <h2>{name}</h2>
        <ul>
            {items.slice(0, expanded ? items.length : limit).map(item => <li key={item.href + item.title}>
                <a href={item.href} onClick={onNavigate}>
                    <span><span lang={/^[가-힣“]/.test(item.title) ? 'ko' : undefined}>{item.title}</span>
                        {item.note && <small>{item.note}</small>}
                    </span>
                    <ArrowIcon />
                </a>
            </li>)}
        </ul>
        {items.length > limit && <button type="button" className="lab-search-more" aria-expanded={expanded}
            onClick={() => setExpanded(value => !value)}>
            {expanded ? 'Show fewer' : 'Show all ' + items.length + ' ' + name.toLowerCase()}
        </button>}
    </section>;
};

const SiteSearch = ({ onOpen }) => {
    const dialog = React.useRef(null);
    const input = React.useRef(null);
    const results = React.useRef(null);
    const [query, setQuery] = React.useState('');
    const index = React.useMemo(labSearchIndex, []);
    const search = labSearchText(query);
    const words = search.split(' ');
    const groups = search ? index.map(group => ({
        name: group.name, items: group.items.filter(item => words.every(word => matchesSearchTerm(item.text, word))),
    })).filter(group => group.items.length) : [{ name: 'Quick links', items: index[0].items }];
    const count = groups.reduce((total, group) => total + group.items.length, 0);
    const openDialog = React.useCallback(() => {
        if (dialog.current.open) return;
        onOpen?.();
        dialog.current.showModal();
        input.current.focus();
        results.current.scrollTop = 0;
    }, [onOpen]);
    const closeDialog = () => dialog.current.close();
    React.useEffect(() => {
        const shortcut = event => {
            if (event.defaultPrevented || event.key !== '/' || event.isComposing || event.ctrlKey || event.altKey || event.metaKey ||
                event.target.isContentEditable || event.target.closest?.('input, textarea, select, [role="textbox"]') ||
                document.querySelector('dialog[open]')) return;
            event.preventDefault();
            openDialog();
        };
        const onNavigate = () => { if (dialog.current.open) dialog.current.close(); };
        window.addEventListener('keydown', shortcut);
        window.addEventListener('hashchange', onNavigate);
        return () => {
            window.removeEventListener('keydown', shortcut);
            window.removeEventListener('hashchange', onNavigate);
        };
    }, [openDialog]);

    const handleKeys = event => {
        if (event.nativeEvent.isComposing || event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            closeDialog();
        } else if (event.key === 'Enter' && event.target === input.current && search) {
            event.preventDefault();
            results.current.querySelector('a')?.click();
        } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            const choices = [input.current, ...results.current.querySelectorAll('a,button')];
            const at = choices.indexOf(event.target);
            if (at < 0) return;
            event.preventDefault();
            choices[(at + (event.key === 'ArrowDown' ? 1 : -1) + choices.length) % choices.length].focus();
        }
    };

    return <>
        <button type="button" className="search-toggle" aria-label="Search site" aria-haspopup="dialog"
            aria-controls="lab-search" aria-keyshortcuts="/" title="Search site (/)" onClick={openDialog}>
            <LabSearchIcon />
        </button>
        <dialog ref={dialog} id="lab-search" className="lab-search" aria-label="Search TSI Lab"
            onClose={() => setQuery('')} onKeyDown={handleKeys}
            onClick={event => { if (event.target === event.currentTarget) closeDialog(); }}>
            <div className="lab-search-panel">
                <div className="lab-search-bar">
                    <LabSearchIcon />
                    <input ref={input} type="text" role="searchbox" aria-label="Search TSI Lab" enterKeyHint="search"
                        autoComplete="off" spellCheck="false" placeholder="Search papers, people, projects…" value={query}
                        onChange={event => { setQuery(event.target.value); results.current.scrollTop = 0; }} />
                    <button type="button" aria-label="Close search" onClick={closeDialog}>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
                            <path d="m5 5 14 14M19 5 5 19" />
                        </svg>
                    </button>
                </div>
                <span role="status" className="sr-only">{search ? count + (count === 1 ? ' result' : ' results') : 'Quick links'}</span>
                <div ref={results} className="lab-search-results">
                    {groups.map(group => <LabSearchGroup key={search + group.name} {...group} onNavigate={closeDialog} />)}
                    {!count && <div className="lab-search-empty">
                        <h2>No results found</h2>
                        <p>Try a name, a conference or a research topic.</p>
                        <button type="button" className="lab-search-more" onClick={() => { setQuery(''); input.current.focus(); }}>Clear search</button>
                    </div>}
                </div>
            </div>
        </dialog>
    </>;
};
