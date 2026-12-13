const MemberName = ({ member }) => <span className="roster-name">
    <span lang="ko">{member.koreanName || member.name}</span>
    {member.englishName && <span className="roster-english" lang="en"> ({member.englishName})</span>}
</span>;

const ProfileHistory = ({ member }) => {
    const sections = [
        { id: 'positions', label: 'Positions', entries: member.positions || [] },
        { id: 'awards', label: 'Awards', entries: [...(member.awards || [])].sort((a,b) => b.year - a.year) },
    ].filter(group => group.entries.length);
    const [current, setCurrent] = React.useState(0);
    const tabRefs = React.useRef([]);
    const tabPrefix = React.useId();
    const switchTab = (event, index) => {
        const count = sections.length;
        const next = { ArrowRight: (index+1)%count, ArrowLeft: (index+count-1)%count, Home: 0, End: count-1 }[event.key];
        if (!Number.isInteger(next)) return;
        event.preventDefault();
        setCurrent(next);
        tabRefs.current[next].focus();
    };
    if (!sections.length) return null;
    return <div className="profile-history">
        <div className="lab-tabs" role="tablist" aria-label="Professional history">
            {sections.map(({id, label, entries}, index) =>
                <button key={id} type="button" ref={button => {tabRefs.current[index] = button;}}
                    id={tabPrefix + id} role="tab" aria-selected={current === index}
                    aria-controls={tabPrefix + id + '-panel'} tabIndex={current === index ? 0 : -1}
                    onClick={() => setCurrent(index)} onKeyDown={event => switchTab(event,index)}>
                    {label}<span aria-hidden="true">{entries.length}</span>
                </button>)}
        </div>
        {sections.map(({id, entries}, index) =>
            <div role="tabpanel" tabIndex={0} id={tabPrefix + id + '-panel'} key={id}
                hidden={index !== current} aria-labelledby={tabPrefix + id}>
                <ul className="history-entries">
                    {entries.map(entry =>
                        <li key={entry.organization + entry.title}>
                            <div>
                                <h3>{entry.title}</h3>
                                {entry.href
                                    ? <a href={entry.href} target="_blank" rel="noopener noreferrer">{entry.organization} <ArrowIcon diagonal /></a>
                                    : <p lang={/[가-힣]/.test(entry.organization) ? 'ko' : undefined}>{entry.organization}</p>}
                            </div>
                            <span>{entry.period || entry.year}</span>
                        </li>)}
                </ul>
            </div>)}
    </div>;
};

const PrincipalInvestigatorCard = ({ member }) => (
    <article className="pi-profile" data-record={member.englishName || member.name} tabIndex="-1">
        <div className="pi-portrait"><img src={member.image} alt={member.koreanName} width="360" height="440" /></div>
        <div className="pi-copy">
            <h2 lang="ko">{member.koreanName} <span className="pi-english" lang="en">({member.englishName})</span></h2>
            <ResourceLinks links={[
                ...(member.links?.scholar ? [{ text: 'Google Scholar', href: member.links.scholar }] : []),
                ...(member.links?.linkedin ? [{ text: 'LinkedIn', href: member.links.linkedin }] : []),
                ...(member.email ? [{ text: 'Email', href: 'mailto:' + member.email }] : []),
            ]} />
            <p className="pi-bio">{member.bio}</p>
            <ProfileHistory member={member}/>
        </div>
    </article>
);

const StudentSection = ({ title, members }) => {
    const namedMembers = members.filter(member => member.name !== 'TBD')
        .sort((a, b) => (a.koreanName || a.name).localeCompare(b.koreanName || b.name, 'ko'));
    if (!namedMembers.length) return null;
    return <section className="roster-section">
        <h2 lang="ko">{title} <span>{namedMembers.length}</span></h2>
        <ul className="roster-students">{namedMembers.map(member => <li key={member.name} tabIndex="-1" data-record={member.englishName || member.name}><MemberName member={member} /></li>)}</ul>
    </section>;
};

window.MembersTabContent = () => {
    const members = window.TSI_Data.membersData || [];
    return (
        <>
            <PageIntro title="Members" />
            {members.filter(member => member.status === 'Principal Investigator').map(member => <PrincipalInvestigatorCard key={member.name} member={member} />)}
            <div className="members-roster">
                <StudentSection title="박사과정" members={members.filter(member => member.status === 'PhD Student')} />
                <StudentSection title="석사과정" members={members.filter(member => ['MS Student', 'Master Thesis Track'].includes(member.status))} />
            </div>
            <div className="roster-footer"><a className="text-link" href="#for-students?section=admissions">Joining the lab <ArrowIcon /></a></div>
        </>
    );
};
