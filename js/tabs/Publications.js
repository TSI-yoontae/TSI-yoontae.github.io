const normalizePublicationText = value => (value || '').toString().toLowerCase().trim();

const getPublicationYear = paper => {
    if (Number.isInteger(paper.year)) return paper.year;
    const text = (paper.venue || '') + ' ' + (paper.title || '');
    const fullYear = text.match(/20\d{2}/);
    if (fullYear) return Number(fullYear[0]);
    const shortYear = text.match(/'(\d{2})/);
    return shortYear ? 2000 + Number(shortYear[1]) : null;
};

const getPublicationKind = (id = '') => {
    const prefix = id.replace(/\[|\]/g, '').charAt(0);
    return { C: 'Conference', J: 'Journal', S: 'Submitted', W: 'Work in Progress' }[prefix] || 'Paper';
};

const getPublicationMetrics = paper => {
    const metrics = window.TSI_Data.venueMetrics?.[paper.metricsKey] || {};
    const ranking = window.TSI_Data.conferenceRankings?.[metrics.conference];
    const items = [];
    if (ranking) items.push({ label: 'CORE ' + ranking.rank, href: ranking.source, title: 'CORE / ICORE conference ranking' });
    if (paper.presentation === 'Oral') {
        // Only reuse a track rate when every paper in that track had an oral slot.
        const oral = metrics.oral;
        if (!oral || oral.year !== getPublicationYear(paper)) return items;
        const { selected, submitted } = oral;
        const hasCounts = Number.isInteger(selected) && submitted > 0 && selected >= 0 && selected <= submitted;
        const rate = hasCounts ? 100 * selected / submitted
            : oral.allAccepted ? metrics.acceptance?.rate : oral.rate;
        if (Number.isFinite(rate)) {
            const label = (oral.allAccepted ? 'Acceptance Rate ' : 'Oral Acceptance Rate ') + rate.toFixed(1) + '%';
            items.push({ label, inlineRate: label, includesPresentation: !oral.allAccepted });
            const note = hasCounts
                ? selected + ' oral presentations / ' + submitted.toLocaleString('en-US') + ' submissions'
                : oral.note;
            if (note) items.push({ label: note, href: oral.source });
        }
    } else if (metrics.acceptance) {
        const { rate, approximate, average } = metrics.acceptance;
        const journal = getPublicationKind(paper.id) === 'Journal';
        const percentage = (Number.isInteger(rate) ? rate : rate.toFixed(1)) + '%';
        const label = approximate ? 'Approximate journal acceptance rate'
            : average ? 'Average journal acceptance rate'
            : journal ? 'Journal acceptance rate' : 'Acceptance rate';
        items.push({
            label: label + ' ' + percentage,
            inlineRate: 'Acceptance Rate ' + percentage,
        });
    }
    return items;
};

const PublicationVenue = ({ paper, showDetails = true, className = 'publication-venue' }) => {
    const metrics = getPublicationMetrics(paper);
    const acceptance = metrics.find(item => item.inlineRate);
    const details = metrics.filter(item => !item.inlineRate);
    // Keep the paper year in the index, separate from a journal-wide rate.
    const venue = getPublicationKind(paper.id) === 'Journal'
        ? paper.venue?.replace(/ · 20\d{2}(?= · |$)/, '') : paper.venue;
    return <>
        {venue && <p className={className}>{venue}
            {paper.presentation && !acceptance?.includesPresentation && <strong> · {paper.presentation}</strong>}
            {acceptance && <span className="venue-rate">
                <span aria-hidden="true"> · </span>
                <strong title={acceptance.label} aria-label={acceptance.label}>{acceptance.inlineRate}</strong>
            </span>}
        </p>}
        {showDetails && details.length > 0 && <ul className="publication-metrics" aria-label="Venue statistics and presentation">
            {details.map(item => <li key={item.label} title={item.title}>
                {item.href ? <a href={item.href} title={item.title} target="_blank" rel="noopener noreferrer">{item.label}</a> : item.label}
            </li>)}
        </ul>}
    </>;
};

const publicationPrincipal = window.TSI_Data.membersData?.find(member => member.status === 'Principal Investigator');

const PublicationAuthorName = ({ author, link = true }) => {
    const isPrincipal = author.name.replace(/[*†]+$/, '').trim() === publicationPrincipal?.englishName;
    const className = isPrincipal ? 'author-highlight' : undefined;
    const href = link && (author.href || (isPrincipal && publicationPrincipal.links?.scholar));
    return href
        ? <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{author.name}</a>
        : <span className={className}>{author.name}</span>;
};

const AuthorList = ({ authors, showDetails = true }) => {
    const [expanded, setExpanded] = React.useState(false);
    const visibleAuthors = expanded ? authors : authors.slice(0, 8);
    // Number the full author list so expanding it never changes existing markers.
    const affiliations = [...new Set(authors.flatMap(author => author.affiliations || []))];
    const visibleAffiliations = new Set(visibleAuthors.flatMap(author => author.affiliations || []));
    return (
        <div className="author-block">
            <div className="author-list">
                {visibleAuthors.map((author, index) => (
                    <React.Fragment key={author.name + index}>
                        <span className="author-name">
                            <PublicationAuthorName author={author} />
                            {showDetails && author.affiliations?.length > 0 && <sup className="author-affiliation-mark" title={author.affiliations.join('; ')}>
                                {author.affiliations.map(name => affiliations.indexOf(name) + 1).join(',')}
                            </sup>}
                            {index < visibleAuthors.length - 1 && ','}
                        </span>
                        {index < visibleAuthors.length - 1 && ' '}
                    </React.Fragment>
                ))}
                {authors.length > 8 && <button className="inline-button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)}>
                    {expanded ? 'Show less' : '+' + (authors.length - 8) + ' more'}
                </button>}
            </div>
            {showDetails && affiliations.length > 0 && <ul className="author-affiliations" aria-label="Author affiliations">
                {affiliations.map((name, index) => visibleAffiliations.has(name) && <li key={name}>
                    <sup>{index + 1}</sup><span>{name}</span>
                </li>)}
            </ul>}
        </div>
    );
};

// Match the venue before the first separator. Edition-specific artwork takes
// precedence over a recurring conference's undated logo.
const publicationIcons = {
    NeurIPS: 'venues/neurips.svg',
    ICML: 'venues/icml.svg',
    ICLR: 'venues/iclr.svg',
    'ICAIF 2026': 'venues/icaif-2026.svg',
    'ICAIF 2025': 'venues/icaif-2025.webp',
    'ICAIF 2023': 'venues/icaif-2023.webp',
    'ACL 2025': 'venues/acl-2025.png',
    'AAAI 2025': 'venues/aaai-2025.svg',
    'KDD 2024': 'venues/kdd-2024.jpg',
    'Communications in Nonlinear Science and Numerical Simulation (CNSNS)': 'venues/cnsns.jpg',
    'Expert Systems with Applications': 'venues/eswa.jpg',
    'Journal of Applied Physics': 'venues/jap.webp',
    'The Journal of Portfolio Management': 'venues/jpm.webp',
    'Finance Research Letters (FRL)': 'venues/frl.jpg',
    'Annals of Operations Research (ANOR)': 'venues/anor.png',
    'Quantitative Finance (QF)': 'venues/qf.jpg',
    'Journal of Money & Finance (KMFA)': 'venues/jmf.webp',
};

const PublicationIcon = ({ venue, kind }) => {
    if (!venue || (kind !== 'Conference' && kind !== 'Journal')) return null;
    const name = venue.split('·')[0].trim();
    const src = publicationIcons[name] || publicationIcons[name.replace(/ 20\d{2}$/, '')];
    if (!src) return null;
    // The full venue and track are already announced in the paper body.
    return <img className={kind === 'Journal' ? 'venue-cover' : 'venue-logo'}
        data-venue={name} src={src} alt="" title={name} decoding="async" />;
};

const PublicationEntry = ({ paper }) => {
    const year = getPublicationYear(paper);
    const kind = getPublicationKind(paper.id);
    const [showDetails, setShowDetails] = React.useState(false);
    const hasDetails = paper.authors?.some(author => author.affiliations?.length) || getPublicationMetrics(paper).some(item => !item.inlineRate);
    const primary = paper.links?.find(link => ['ACM', 'arXiv', 'paper'].includes(link.text))
        ?? paper.links?.find(link => link.text === 'GitHub');
    return (
        <article className="publication-entry">
            <div className="publication-index">
                <span className="mono">{paper.id}</span>
                <span>{year || 'In progress'}</span>
                <span className="kind-label">{kind}</span>
                <PublicationIcon venue={paper.venue} kind={kind} />
            </div>
            <div className="publication-body">
                <h3>{primary ? <a href={primary.href} target="_blank" rel="noopener noreferrer">{paper.title}</a> : paper.title}</h3>
                {(paper.authors || []).length > 0 && <AuthorList authors={paper.authors} showDetails={showDetails} />}
                <PublicationVenue paper={paper} showDetails={showDetails}/>
                {paper.award && <p className="publication-award"><span aria-hidden="true">↗</span> {paper.award}</p>}
                <div className="archive-actions">
                    {paper.links?.length > 0 && <ResourceLinks links={paper.links} />}
                    {!!hasDetails && <button type="button" className="archive-details" aria-expanded={showDetails} onClick={()=>setShowDetails(v=>!v)}>
                        {showDetails ? 'Hide details' : 'Details'}<span aria-hidden="true">{showDetails?'−':'+'}</span>
                    </button>}
                </div>
            </div>
        </article>
    );
};

const PublicationListSection = ({ title, description, papers }) => papers.length ? (
    <section className="content-section publication-section">
        <SectionHeading title={title} description={description}><span className="count-label">{papers.length} {papers.length === 1 ? 'paper' : 'papers'}</span></SectionHeading>
        <div className="publication-list">{papers.map(paper => <PublicationEntry key={paper.id + paper.title} paper={paper} />)}</div>
    </section>
) : null;

const archiveTypes = [['all', 'All'], ['publication', 'Publication'], ['conference', 'Conference'], ['journal', 'Journal'], ['working', 'Working Papers']];
window.PublicationsTabContent = ({ initialQuery = '', initialArea = '' }) => {
    const publications = window.TSI_Data.publications || [];
    const workingPapers = window.TSI_Data.workingPapers || [];
    const allPapers = React.useMemo(() => [
        ...publications.map(paper => ({ ...paper, sourceType: 'publication' })),
        ...workingPapers.map(paper => ({ ...paper, sourceType: 'working' })),
    ], [publications, workingPapers]);
    const [query, setQuery] = React.useState(initialQuery);
    const [area, setArea] = React.useState(() => researchDirections.some(item => item.id === initialArea) ? initialArea : '');
    const [type, setType] = React.useState('all');
    const [year, setYear] = React.useState('all');
    const years = [...new Set(allPapers.map(getPublicationYear))].filter(Boolean).sort((a, b) => b - a);
    const keywords = normalizePublicationText(query).split(/\s+/).filter(Boolean);
    const filtered = allPapers.filter(paper => {
        if (area && !paper.researchAreas?.includes(area)) return false;
        const haystack = normalizePublicationText([paper.id, paper.title, paper.venue, paper.presentation, paper.award, ...getPublicationMetrics(paper).map(item => item.label),
            ...paperAreaLabels(paper), ...(paper.topics || []), ...(paper.authors || []).flatMap(author => [author.name, ...(author.affiliations || [])])].join(' '));
        const matchesType = type === 'all' || type === paper.sourceType
            || (paper.sourceType === 'publication' && getPublicationKind(paper.id).toLowerCase() === type);
        return matchesType && (year === 'all' || getPublicationYear(paper) === Number(year)) && keywords.every(term => matchesSearchTerm(haystack, term));
    });
    // Keep area links shareable without remounting the archive or losing focus.
    const changeArea = (value, search = query) => {
        setArea(value);
        const params = new URLSearchParams();
        if (value) params.set('area', value);
        if (search) params.set('q', search);
        window.history.replaceState(null, '', '#publications' + (params.toString() ? '?' + params : ''));
    };
    const reset = () => { changeArea('', ''); setQuery(''); setType('all'); setYear('all'); };
    return (
        <>
            <PageIntro title="Publications">
                <div className="intro-stats"><div><strong>{publications.length}</strong><span>Publications</span></div><div><strong>{workingPapers.length}</strong><span>Working papers</span></div></div>
            </PageIntro>
            <div className="filter-panel">
                <div className="search-row">
                    <label className="search-field">
                        <span className="sr-only">Search publications</span>
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m16 16 4 4" /></svg>
                        <input type="search" placeholder="Search papers, authors, topics…" value={query} onChange={event => setQuery(event.target.value)} />
                    </label>
                    <label className="year-select archive-area">
                        <span className="sr-only">Research area</span>
                        <select value={area} onChange={event => changeArea(event.target.value)}>
                            <option value="">All research areas</option>
                            {researchDirections.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
                        </select>
                    </label>
                    <label className="year-select archive-type">
                        <span className="sr-only">Publication type</span>
                        <select value={type} onChange={event=>setType(event.target.value)}>{archiveTypes.map(([value, label])=>
                            <option key={value} value={value}>{value==='all'?'All types':label}</option>)}</select>
                    </label>
                    <label className="year-select"><span className="sr-only">Publication year</span><select value={year} onChange={event => setYear(event.target.value)}><option value="all">All years</option>{years.map(item => <option key={item} value={item}>{item}</option>)}</select></label>
                    <button className="text-button" onClick={reset}>Reset</button>
                </div>
                <div className="filter-group" role="group" aria-label="Publication type">
                    {archiveTypes.map(([value, label]) =>
                        <FilterButton key={value} active={type === value} onClick={() => setType(value)}>{label}</FilterButton>)}
                </div>
            </div>
            <div className="results-meta">
                <p role="status">Showing <strong>{filtered.length}</strong> of {allPapers.length} papers</p>
                <p className="author-key">
                    <span><b>*</b> Equal contribution</span>
                    <span><b>†</b> Corresponding author</span>
                </p>
            </div>
            <PublicationListSection title={type === 'journal' ? 'Journal articles' : type === 'conference' ? 'Conference papers' : 'Conferences & journals'}
                papers={filtered.filter(paper => paper.sourceType === 'publication')} />
            <PublicationListSection title="Working papers" papers={filtered.filter(paper => paper.sourceType === 'working')} />
            {!filtered.length && <EmptyState><h2>No papers found.</h2><p>Try another keyword, year, or publication type.</p><button className="button button-dark" onClick={reset}>Clear filters <ArrowIcon /></button></EmptyState>}
        </>
    );
};
