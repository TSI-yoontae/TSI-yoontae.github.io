const labCourses = [
    {
        id: 'optimization', icon: 'teaching/optimization.svg', keywords: '최적화 볼록최적화',
        title: 'Optimization For Data Science (Convex Optimization)',
        term: 'Spring 2026',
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
    { id: 'foundation', icon: 'teaching/foundation.svg', title: 'Foundation Models', term: 'Fall 2026', keywords: '파운데이션 모델', links: [] },
    { id: 'finance', icon: 'teaching/finance.svg', title: 'Financial Application', term: 'Fall 2025 · Fall 2026', keywords: '금융 응용', links: [] },
    { id: 'python', icon: 'teaching/python.svg', title: 'Python Programming', term: 'Fall 2025 · Spring 2026', keywords: '파이썬 프로그래밍', links: [] },

];

// These are teaching engagements, not courses with a materials archive.
const teachingEngagements = [
    {
        id: 'hint', icon: 'teaching/hyundai.svg',
        category: 'Industry Training',
        title: 'HINT (HMG Incubation of New Talent)',
        institution: 'Hyundai Motor Group',
        role: 'Lecturer',
        term: 'Fall 2026',
        duration: '48 hours',
        keywords: '현대자동차그룹 현대차 산업체 교육 48시간',
    },
    {
        id: 'oxford', icon: 'teaching/radcliffe.svg',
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
                <img className="teaching-icon" src={entry.icon} alt="" width="64" height="56" />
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

window.TeachingTabContent = () => (
    <>
        <PageIntro title="Teaching">
            <a className="text-link" href="#for-students">Reading list <ArrowIcon /></a>
        </PageIntro>
        <section className="course-grid" aria-label="Courses">
            {labCourses.map(course => (
                <article className="course-card" key={course.id} data-record={course.id} tabIndex="-1">
                    <img className="teaching-icon" src={course.icon} alt="" width="64" height="56" />
                    <h2>{course.title}</h2>
                    <p className="course-term">{course.term}</p>
                    {course.links.length > 0 && <details className="disclosure course-materials">
                        <summary>Course materials <span>({course.links.length} PDFs)</span><ChevronDown /></summary>
                        <ul>{course.links.map(link => <li key={link.href}><a href={link.href} target="_blank" rel="noopener noreferrer"><span>{link.text}</span><span className="file-type">PDF <ArrowIcon diagonal /></span></a></li>)}</ul>
                    </details>}
                </article>
            ))}
        </section>
        <TeachingEngagements />
    </>
);
