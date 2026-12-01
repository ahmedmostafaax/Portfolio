import React, { useEffect, useRef, useState } from 'react';
import { ButtonLink, Closing, FileCard, Group, Paragraph, Row, Rows, TextLink } from './ui';
import hero from './photos/ahmed.jpg';
import shotPosKitchen from './photos/pos-kitchen-board.jpg';
import shotPosDashboard from './photos/pos-dashboard.jpg';
import shotPosCustomer from './photos/pos-customer-table.jpg';
import shotLmsCourses from './photos/lms-courses.jpg';

const DEMO_NOTE = 'Captured from the real app running locally with demo data.';

const CODE_SNIPPET = `// Cafe POS - the public endpoint guests use to order from their table.
// It never trusts client-side prices: it rebuilds the order from MongoDB's
// current menu, validates the coupon, then pushes the order to the kitchen,
// bar and cashier screens instantly over Socket.IO.

export const createPublicOrder = catchAsync(async (req, res, next) => {
  const { tableId, items, guests, notes, dineIn = true, couponCode, payMethod = "" } = req.body;

  if (!tableId || !items?.length) {
    return next(new AppError("الترابيزة والأصناف مطلوبة", 400));
  }

  // Never trust client-side prices: rebuild the order from MongoDB's current menu.
  const menuIds = items.map((item) => item.menuId);
  const menuItems = await Menu.find({ _id: { $in: menuIds }, available: true });
  if (menuItems.length !== new Set(menuIds.map(String)).size) {
    return next(new AppError("يوجد صنف غير متاح، حدّث المنيو وحاول مرة أخرى", 400));
  }
  const menuById = new Map(menuItems.map((item) => [String(item._id), item]));
  const safeItems = items.map((item) => {
    const menuItem = menuById.get(String(item.menuId));
    return { menuId: menuItem._id, name: menuItem.nameAr || menuItem.name, station: menuItem.station, price: menuItem.price, qty: Math.max(1, Number(item.qty) || 1), options: item.options || {}, notes: item.notes || "", status: "pending" };
  });
  const subtotal = safeItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  // ... coupon validation ...
  const order = await Order.create({
    tableId,
    items: safeItems,
    totalPrice: subtotal - discount,
    guests: guests || 1,
    dineIn,
    notes: notes || "",
    status: "active",
    paymentStatus: "unpaid",
    payMethod,
    discount,
    extra: couponCode ? { couponCode: String(couponCode).toUpperCase(), subtotal } : { subtotal },
  });
  const io = req.app.get("io");
  if (io) {
    io.emit("order_created", order);
    // ...
  }
`;

const projects = [
    {
        number: 1,
        name: 'ERB LMS',
        tagline: 'Full-stack learning management system',
        stack: ['Next.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Docker', 'Nginx'],
        points: [
            'Role-based portals for admins, instructors and students, with secure REST APIs and video lesson management.',
            'Authentication, file uploads and a bilingual Arabic/English responsive UI.',
            'Containerized with Docker and Nginx and deployed.',
        ],
        repo: 'https://github.com/ahmedmostafaax/erb-lms',
        demo: 'https://erb-lms-web.onrender.com',
        shots: [
            { src: shotLmsCourses, alt: 'LMS course catalog in Arabic showing published course cards with levels, ratings and prices', caption: 'Course catalog · ' + DEMO_NOTE },
        ],
    },
    {
        number: 2,
        name: 'Cafe POS',
        tagline: 'Full-stack restaurant point of sale',
        stack: ['React.js', 'Node.js', 'Express', 'Socket.IO', 'MongoDB', 'Tailwind CSS', 'Docker'],
        points: [
            'Dine-in, takeaway and QR-based table ordering.',
            'Real-time kitchen and bar production boards, service calls and live order updates over Socket.IO.',
            'Admin panel for menu, tables, users, offers and payment gateway integration.',
        ],
        repo: 'https://github.com/ahmedmostafaax/cafe-pos',
        demo: 'https://cafe-pos-whtg.onrender.com',
        shots: [
            { src: shotPosKitchen, alt: 'Kitchen board in Arabic showing three live orders with table numbers and items', caption: 'Kitchen board with live orders · ' + DEMO_NOTE },
            { src: shotPosDashboard, alt: 'Admin dashboard in Arabic with daily order stats and a live table map', caption: 'Admin dashboard · ' + DEMO_NOTE },
            { src: shotPosCustomer, alt: 'Customer QR table menu on a phone showing Arabic menu items with photos and prices', caption: 'Customer QR menu (mobile) · ' + DEMO_NOTE },
        ],
    },
    {
        number: 3,
        name: 'ERP HR System',
        tagline: 'Full-stack HR management platform',
        stack: ['Next.js 16', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
        points: [
            'Manages employees, departments, shifts and payroll cycles.',
            'Secure CRUD APIs with a bilingual Arabic/English UI.',
            'Fully responsive layout.',
        ],
        repo: 'https://github.com/ahmedmostafaax/HR-Payroll-System-ERB-',
        demo: 'https://erb-hr-web.onrender.com',
        shots: [],
    },
    {
        number: 4,
        name: 'Ryde',
        tagline: 'Full-stack ride-hailing app',
        stack: ['React.js', 'Node.js', 'Express', 'Socket.IO', 'MongoDB', 'JWT', 'Tailwind CSS'],
        points: [
            'Rider, driver and admin roles. Riders request a trip on a map, drivers send price offers, and the rider picks one.',
            'Live trip, offer and driver-location updates over Socket.IO, plus ratings and ride history.',
            'JWT authentication, Joi validation, password reset by email code and a bilingual UI.',
        ],
        repo: 'https://github.com/ahmedmostafaax/Ryde-Ride-Hailing-App',
        demo: 'https://ride-system-app.onrender.com',
        shots: [],
    },
];

const skillRows = [
    { name: 'Frontend', detail: 'React.js · Next.js · TypeScript · JavaScript · Tailwind CSS · Redux Toolkit · Zustand · Zod' },
    { name: 'Backend', detail: 'Node.js · Express.js · MongoDB · PostgreSQL · Socket.IO · JWT · REST APIs' },
    { name: 'DevOps and tools', detail: 'Docker · Nginx · Git · GitHub Actions · CI/CD · Postman · RabbitMQ · Agile (Scrum)' },
    { name: 'Testing', detail: 'Manual testing · API testing (Postman) · Cypress · Bug reporting' },
];

const educationRows = [
    { name: 'B.Sc. in Computer Science', detail: 'Al-Obour Higher Institute, Cairo · 2024' },
    { name: 'Front-End Developer course', detail: 'Route Academy, May–Sep 2023 · React.js, Bootstrap 5, Redux Toolkit, SASS' },
    { name: 'Back-End Developer course', detail: 'Route Academy, Oct 2023–Mar 2024 · Node.js, Express, MongoDB, Socket.IO' },
    { name: 'Languages', detail: 'Arabic native · English fluent' },
];

const GREETING = "Hi! I'm Ahmed's portfolio assistant. Ask me about his experience, tech stack, projects, education or how to reach him. Quick answers from his CV, not a live AI.";
const FALLBACK = "I can answer questions about Ahmed's experience, tech stack, projects, availability, education, languages and contact details. Try one of the suggested questions.";

const brain: { id: string; label: string | null; keywords: string[]; answer: string }[] = [
    {
        id: 'contact', label: 'Contact',
        keywords: ['contact', 'email', 'mail', 'phone', 'reach', 'number', 'whatsapp', 'call'],
        answer: 'Email: ahmedmostafa0x@gmail.com\nPhone: +20 12 8938 9738\nLinkedIn: linkedin.com/in/ahmed-mostafa0x\nGitHub: github.com/ahmedmostafaax',
    },
    {
        id: 'availability', label: 'Availability',
        keywords: ['available', 'availability', 'hire', 'hiring', 'open to', 'opportunit', 'freelance', 'remote', 'full-time', 'full time', 'join'],
        answer: 'Yes, Ahmed is open to full-stack opportunities. Email him at ahmedmostafa0x@gmail.com and he will get back to you.',
    },
    {
        id: 'demos', label: 'Screenshots',
        keywords: ['demo', 'screenshot', 'screen shot', 'shot', 'live link', 'video', 'gif', 'photo', 'picture', 'image'],
        answer: 'The Projects section shows real screenshots of Cafe POS (kitchen board, admin dashboard, customer QR menu) and the LMS course catalog, captured from the actual apps running locally with demo data from Ahmed\'s own repos. Each project card also has a GitHub Repo link and a Live Demo link. The demos run on free hosting, so the first load can take a short while.',
    },
    {
        id: 'location', label: null,
        keywords: ['based', 'location', 'live', 'cairo', 'egypt', 'from'],
        answer: 'Ahmed is based in Egypt.',
    },
    {
        id: 'education', label: 'Education',
        keywords: ['education', 'study', 'studied', 'degree', 'university', 'college', 'course', 'route', 'certificate', 'graduat', 'school'],
        answer: 'B.Sc. in Computer Science, Al-Obour Higher Institute, Cairo (2024).\nFront-End Developer course at Route Academy (May–Sep 2023): React.js, Bootstrap 5, Redux Toolkit, SASS.\nBack-End Developer course at Route Academy (Oct 2023–Mar 2024): Node.js, Express, MongoDB, Socket.IO.',
    },
    {
        id: 'languages', label: 'Languages',
        keywords: ['language', 'arabic', 'english', 'speak'],
        answer: 'Arabic is his native language, and he is fluent in English.',
    },
    {
        id: 'projects', label: 'Projects',
        keywords: ['project', 'built', 'build', 'lms', 'pos', 'erp', 'dashboard', 'github', 'repo'],
        answer: 'Four highlights:\n1. ERB LMS: learning platform with role-based portals, video lessons and a bilingual UI, deployed with Docker and Nginx.\n2. Cafe POS: restaurant POS with QR table ordering and live kitchen boards over Socket.IO.\n3. ERP HR System: employees, departments, shifts and payroll on Next.js 16 and PostgreSQL.\n4. Ryde: ride-hailing app where riders request trips, drivers send price offers and the rider picks, with live updates over Socket.IO.\nAll four have GitHub repos and live demos linked on this page.',
    },
    {
        id: 'stack', label: 'Tech stack',
        keywords: ['stack', 'skill', 'tech', 'react', 'next', 'node', 'typescript', 'tools', 'docker', 'mongo', 'postgres'],
        answer: 'Frontend: React, Next.js, TypeScript, JavaScript, Tailwind CSS, Redux Toolkit, Zustand, Zod.\nBackend: Node.js, Express, MongoDB, PostgreSQL, Socket.IO, JWT, REST APIs.\nDevOps and tools: Docker, Nginx, Git, GitHub Actions, CI/CD, Postman, RabbitMQ.\nTesting: manual testing, API testing with Postman, Cypress, bug reporting.',
    },
    {
        id: 'experience', label: 'Experience',
        keywords: ['experience', 'work', 'worked', 'job', 'akm', 'employment', 'years', 'company', 'career'],
        answer: 'Ahmed has 2+ years of full-stack experience across professional work and personal projects.\nAt AKM (Jul 2024 – Feb 2025) he built and maintained a full-stack e-commerce platform: secure REST APIs, RBAC authentication and real-time order updates over MQTT, using React, Node.js and MongoDB.',
    },
];

const CODE_CONTROL = new Set(['if', 'return']);
const CODE_PATTERN = /(\/\/.*)|("(?:[^"\\]|\\.)*")|\b(export|const|new|async|await|if|return|true|false)\b|(\.?[A-Za-z_$][\w$]*(?=\s*\())|(\.[A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)/g;

type CodeToken = { text: string; cls?: string };

// Splits one line of CODE_SNIPPET into colored spans. The snippet text itself is
// rendered verbatim; this only assigns VS Code Dark+ style classes.
function tokenizeLine(line: string): CodeToken[] {
    const tokens: CodeToken[] = [];
    let last = 0;
    for (const match of line.matchAll(CODE_PATTERN)) {
        const index = match.index ?? 0;
        if (index > last) tokens.push({ text: line.slice(last, index) });
        const [text, comment, str, keyword, call, property, num] = match;
        let cls: string | undefined;
        if (comment) cls = 'pf-tok-comment';
        else if (str) cls = 'pf-tok-string';
        else if (keyword) cls = CODE_CONTROL.has(keyword) ? 'pf-tok-control' : 'pf-tok-keyword';
        else if (call) cls = 'pf-tok-function';
        else if (property) cls = 'pf-tok-property';
        else if (num) cls = 'pf-tok-number';
        tokens.push({ text, cls });
        last = index + text.length;
    }
    if (last < line.length) tokens.push({ text: line.slice(last) });
    return tokens;
}

const CODE_LINES = CODE_SNIPPET.replace(/\n$/, '').split('\n');

function CodeWindow() {
    return <figure className="pf-vscode" dir="ltr" aria-label="Code excerpt from order.controller.js in the cafe-pos repository">
        <div className="pf-vscode-tabs">
            <span className="pf-vscode-tab"><span className="pf-vscode-jsbadge" aria-hidden="true">JS</span> order.controller.js</span>
        </div>
        <p className="pf-vscode-crumb">backend &gt; src &gt; modules &gt; order &gt; order.controller.js</p>
        <div className="pf-vscode-body">
            {CODE_LINES.map((line, i) => <div className="pf-vscode-line" key={i}>
                <span className="pf-vscode-gutter" aria-hidden="true">{i + 1}</span>
                <span className="pf-vscode-codeline">{tokenizeLine(line).map((token, j) =>
                    token.cls ? <span key={j} className={token.cls}>{token.text}</span> : token.text)}</span>
            </div>)}
        </div>
    </figure>;
}

type Msg = { from: 'bot' | 'user'; text: string };

const chipOrder = ['experience', 'stack', 'projects', 'demos', 'availability', 'contact', 'education', 'languages'];

function answerFor(question: string): string {
    const q = question.toLowerCase();
    for (const entry of brain) {
        if (entry.keywords.some((k) => q.includes(k))) return entry.answer;
    }
    return FALLBACK;
}

function ScribbleCircle({ n }: { n: number }) {
    return <span className="pf-scribble" aria-hidden="true">
        <svg viewBox="0 0 44 44"><path d="M22 3 C34 3 41 10 41 22 C41 34 33 41 21 41 C10 41 3 33 3 21 C3 10 11 2 24 3" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /></svg>
        <span className="pf-scribble-n">{n}</span>
    </span>;
}

function ScribbleArrow() {
    return <svg className="pf-arrow" viewBox="0 0 70 44" aria-hidden="true">
        <path d="M6 8 C24 2 48 8 60 28 M60 28 L50 27 M60 28 L58 17" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>;
}

function Pills({ items }: { items: string[] }) {
    return <span className="pf-pills">{items.map((item) => <span key={item} className="pf-pill">{item}</span>)}</span>;
}

function ChatBot() {
    const [messages, setMessages] = useState<Msg[]>([{ from: 'bot', text: GREETING }]);
    const [draft, setDraft] = useState('');
    const logRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const log = logRef.current;
        if (log) log.scrollTop = log.scrollHeight;
    }, [messages]);

    const ask = (question: string) => {
        const text = question.trim();
        if (!text) return;
        setMessages((prev) => [...prev, { from: 'user', text }, { from: 'bot', text: answerFor(text) }]);
        setDraft('');
    };

    return <div className="pf-chat">
        <p className="pf-chat-note">Quick answers from Ahmed's CV. Nothing here is a live AI, and nothing you type leaves this page.</p>
        <div className="pf-chips">
            {chipOrder.map((id) => brain.find((entry) => entry.id === id)!).map((entry) =>
                <button key={entry.id} type="button" className="pf-chip" onClick={() => ask(entry.label as string)}>{entry.label}</button>)}
        </div>
        <div className="pf-chat-log" ref={logRef} aria-live="polite">
            {messages.map((msg, index) => <div key={index} className={msg.from === 'user' ? 'pf-m pf-m-user' : 'pf-m pf-m-bot'}>{msg.text}</div>)}
        </div>
        <div className="pf-inputrow">
            <input
                className="pf-input"
                aria-label="Ask a question about Ahmed"
                placeholder="Type your question…"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => { if (event.key === 'Enter') ask(draft); }}
            />
            <button type="button" className="pf-send" onClick={() => ask(draft)}>Ask</button>
        </div>
    </div>;
}

export function App() {
    const heroRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const root = heroRef.current?.parentElement;
        if (!root || !('IntersectionObserver' in window)) return;
        const sections = Array.from(root.children).filter((node) => node !== heroRef.current);
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('pf-reveal');
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.05 });
        sections.forEach((section, index) => {
            (section as HTMLElement).style.setProperty('--pf-delay', `${Math.min(index * 55, 275)}ms`);
            observer.observe(section);
        });
        return () => observer.disconnect();
    }, []);

    return <FileCard>
        <div className="pf-hero" ref={heroRef}>
            <div className="pf-hero-text">
                <p className="pf-annotation">open to full-stack opportunities <ScribbleArrow /></p>
                <h1 className="pf-title">Ahmed Mostafa Goda</h1>
                <p className="pf-role">Full-Stack Engineer · Egypt</p>
                <Paragraph>Full-Stack Engineer with 2+ years of experience building web applications with React, Next.js and Node.js, including real-time features, secure APIs and containerized deployments. Built four full-stack projects: an LMS, a restaurant POS, an HR/Payroll platform and a ride-hailing app.</Paragraph>
                <div className="pf-cta">
                    <ButtonLink href="mailto:ahmedmostafa0x@gmail.com" variant="primary">Hire me</ButtonLink>
                    <ButtonLink href="https://github.com/ahmedmostafaax" variant="secondary">GitHub profile</ButtonLink>
                    <ButtonLink href="https://www.linkedin.com/in/ahmed-mostafa0x/" variant="secondary">LinkedIn</ButtonLink>
                </div>
                <p className="pf-tally"><span className="pf-tally-mark" aria-hidden="true">卌</span> 4 projects: LMS, POS, HR/Payroll and ride-hailing.</p>
            </div>
            <img className="pf-hero-img" src={hero} alt="Portrait of Ahmed Mostafa smiling, wearing a light blue shirt" />
        </div>

        <Group label="Where I worked" heading="Experience">
            <div className="pf-card">
                <div className="pf-card-top">
                    <div>
                        <p className="pf-card-name">Full Stack Developer · AKM</p>
                        <p className="pf-card-sub">E-commerce system</p>
                    </div>
                    <span className="pf-pill pf-pill-date">Jul 2024 – Feb 2025</span>
                </div>
                <ul className="pf-points">
                    <li>Built and maintained a scalable full-stack e-commerce platform: responsive user interfaces, secure REST APIs, authentication and authorization (RBAC), and database architecture.</li>
                    <li>Implemented real-time order updates and notifications using MQTT.</li>
                </ul>
                <Pills items={['React.js', 'Node.js', 'MongoDB', 'MQTT', 'JWT', 'RBAC']} />
            </div>
        </Group>

        <Group label="Selected work" heading="Projects">
            <div className="pf-grid">
                {projects.map((project) => <div key={project.name} className="pf-card">
                    <div className="pf-card-top">
                        <div>
                            <p className="pf-card-name"><ScribbleCircle n={project.number} /> {project.name}</p>
                            <p className="pf-card-sub">{project.tagline}</p>
                        </div>
                    </div>
                    <ul className="pf-points">
                        {project.points.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                    <Pills items={project.stack} />
                    {project.shots.length > 0 && <div className="pf-shots">
                        {project.shots.map((shot) => <figure key={shot.alt} className="pf-shot">
                            <img src={shot.src} alt={shot.alt} />
                            <figcaption>{shot.caption}</figcaption>
                        </figure>)}
                    </div>}
                    <p className="pf-repolink"><TextLink href={project.repo}>GitHub Repo</TextLink> · <TextLink href={project.demo}>Live Demo</TextLink></p>
                </div>)}
            </div>
        </Group>

        <Group label="Real code" heading="From the code">
            <Paragraph>A genuine function from the Cafe POS backend: the public table-ordering endpoint. It rebuilds every price from the database instead of trusting the customer's browser, validates the coupon, then broadcasts the new order to the kitchen, bar and cashier screens over Socket.IO.</Paragraph>
            <CodeWindow />
            <p className="pf-repolink"><TextLink href="https://github.com/ahmedmostafaax/cafe-pos/blob/main/backend/src/modules/order/order.controller.js">See the full file on GitHub</TextLink></p>
        </Group>

        <Group label="What I work with" heading="Technical skills">
            <Rows>
                {skillRows.map((row) => <Row key={row.name} name={row.name} detail={row.detail} />)}
            </Rows>
        </Group>

        <Group label="Background" heading="Education and courses">
            <Rows>
                {educationRows.map((row) => <Row key={row.name} name={row.name} detail={row.detail} />)}
            </Rows>
        </Group>

        <Group label="Visitor questions" heading="Ask about Ahmed">
            <ChatBot />
        </Group>

        <Group label="Get in touch" heading="Contact">
            <Paragraph>The fastest way to reach me is email: <TextLink href="mailto:ahmedmostafa0x@gmail.com">ahmedmostafa0x@gmail.com</TextLink>. You can also call <TextLink href="tel:+201289389738">+20 12 8938 9738</TextLink>, or find me on <TextLink href="https://www.linkedin.com/in/ahmed-mostafa0x/">LinkedIn</TextLink> and <TextLink href="https://github.com/ahmedmostafaax">GitHub</TextLink>.</Paragraph>
        </Group>

        <Closing>Based on Ahmed's CV. Built with React and Vite.</Closing>
    </FileCard>;
}
