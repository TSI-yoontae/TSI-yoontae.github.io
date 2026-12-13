const labCourses = [
        {
            title: 'Optimization For Data Science (Convex Optimization)',
            term: '1st Semester, 2026',
            links: [
                { text: 'Convex Set & Convex Function (To be updated)', href: 'js/tabs/convex/week1_convex.pdf' },
                { text: 'Convex Optimization Problem', href: 'js/tabs/convex/4_Convex_Optimization_Problem.pdf' },
                { text: 'Lagrange Duality (Part 1)', href: 'js/tabs/convex/5_Lagrange_part_1.pdf' },
                { text: 'Lagrange Duality (Part 2)', href: 'js/tabs/convex/6_Lagrange_part_2.pdf' },
                { text: 'Dual Conjugacy', href: 'js/tabs/convex/7_Conjugacy.pdf' },
                { text: 'Decision Focused Learning (Implicit Layer)', href: 'js/tabs/convex/8_DFL.pdf' },
                { text: 'First-Order Optimization Methods', href: 'js/tabs/convex/9_Optimization.pdf' },
            ],
        },
        { title: 'Foundation Models', term: '2nd Semester, 2026', links: [] },
        { title: 'Financial Application', term: '2nd Semester, 2025 / 2nd Semester, 2026', links: [] },
        { title: 'Python Programming', term: '2nd Semester, 2025 / 1st Semester, 2026', links: [] },

    ];

// These are teaching engagements, not courses with a materials archive.
const teachingEngagements = [
    {
        id: 'hint',
        category: 'Industry Training',
        title: 'HINT (HMG Incubation of New Talent)',
        institution: 'Hyundai Motor Group',
        role: 'Lecturer',
        term: 'Fall 2026',
        duration: '48 hours',
        keywords: '현대자동차그룹 현대차 산업체 교육 48시간',
    },
    {
        id: 'oxford',
        category: 'Guest Lecturer',
        title: 'Time Series Analysis and Signal Processing',
        institution: 'University of Oxford',
        term: 'Spring 2025',
        keywords: '옥스퍼드 옥스포드 특강 초청 강의 시계열 분석 신호 처리',
    },
];

const TeachingEngagements = () => (
    <section className="teaching-engagements" aria-label="Industry training and guest lectures">
        {teachingEngagements.map(entry => (
            <article key={entry.id} className="teaching-engagement" data-record={entry.id} tabIndex="-1">
                <div className="engagement-meta">
                    <span>{entry.category}</span>
                    <span>{entry.term}</span>
                </div>
                <h2>{entry.title}</h2>
                <p>
                    <span>{entry.role && entry.role + ', '}{entry.institution}</span>
                    {entry.duration && <span className="engagement-duration">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="9"/><path d="M12 6.8V12l3.5 2"/>
                        </svg>
                        {entry.duration}
                    </span>}
                </p>
            </article>
        ))}
    </section>
);

const TeachingSection = () => (
    <>
        <div className="course-grid">
            {labCourses.map((course, index) => (
                <article className="course-card" key={course.title}>
                    <div className="course-meta"><span className="mono">0{index + 1}</span><span>{course.term}</span></div>
                    <h2>{course.title}</h2>
                    {course.links.length > 0 ? <details className="disclosure course-materials" open>
                        <summary>Course materials <span className="count-label">{course.links.length} resources</span><span className="disclosure-symbol" aria-hidden="true">+</span></summary>
                        <ul>{course.links.map(link => <li key={link.href}><a href={link.href} target="_blank" rel="noopener noreferrer"><span>{link.text}</span><span className="file-type">PDF <ArrowIcon diagonal /></span></a></li>)}</ul>
                    </details> : <p className="course-no-materials">Materials will be shared when available.</p>}
                </article>
            ))}
        </div>
        <TeachingEngagements />
        <div className="inline-callout"><p>Looking for a starting point?</p><a className="text-link" href="#for-students">Explore the reading list <ArrowIcon /></a></div>
    </>
);
