const sidebar = document.getElementById('sidebar');
const sidebarToggle = document.getElementById('sidebar-toggle');
const sidebarClose = document.getElementById('sidebar-close');
const sidebarOverlay = document.getElementById('sidebar-overlay');
const navLinks = [...document.querySelectorAll('#site-nav a')];
const authOpenLinks = [...document.querySelectorAll('[data-open-auth-modal="true"]')];
const authModal = document.getElementById('auth-modal');
const authModalBackdrop = document.getElementById('auth-modal-backdrop');
const authModalClose = document.getElementById('auth-modal-close');
const sections = [...document.querySelectorAll('section[id]')];
const yearEl = document.getElementById('year');
const langToggle = document.getElementById('lang-toggle');
const themeToggle = document.getElementById('theme-toggle');
const typedRole = document.getElementById('typed-role');
const backToTop = document.getElementById('back-to-top');

const contactForm = document.getElementById('contact-form');
const fieldName = document.getElementById('name');
const fieldEmail = document.getElementById('email');
const fieldMessage = document.getElementById('message');

const authForm = document.getElementById('auth-form');
const authNameInput = document.getElementById('auth-name');
const authEmailInput = document.getElementById('auth-email');
const authPasswordInput = document.getElementById('auth-password');
const registerBtn = document.getElementById('register-btn');
const loginBtn = document.getElementById('login-btn');
const logoutBtn = document.getElementById('logout-btn');
const authSession = document.getElementById('auth-session');
const authUserName = document.getElementById('auth-user-name');
const authMessage = document.getElementById('auth-message');

const userProjectForm = document.getElementById('user-project-form');
const upTitle = document.getElementById('up-title');
const upDesc = document.getElementById('up-desc');
const upStack = document.getElementById('up-stack');
const upLive = document.getElementById('up-live');
const upCode = document.getElementById('up-code');
const projectMessage = document.getElementById('project-message');
const myProjectsEmpty = document.getElementById('my-projects-empty');
const myProjectsList = document.getElementById('my-projects-list');

const textNodes = [...document.querySelectorAll('[data-i18n]')];
const htmlNodes = [...document.querySelectorAll('[data-i18n-html]')];
const placeholderNodes = [...document.querySelectorAll('[data-i18n-placeholder]')];

const ruTextDict = {};
const ruHtmlDict = {};
const ruPlaceholderDict = {};

textNodes.forEach((node) => {
    ruTextDict[node.dataset.i18n] = node.textContent;
});

htmlNodes.forEach((node) => {
    ruHtmlDict[node.dataset.i18nHtml] = node.innerHTML;
});

placeholderNodes.forEach((node) => {
    ruPlaceholderDict[node.dataset.i18nPlaceholder] = node.getAttribute('placeholder') || '';
});

const ruPageTitle = document.title;

const enTextDict = {
    nav_home: 'Home',
    nav_services: 'Services',
    nav_projects: 'Projects',
    nav_auth: 'Auth',
    nav_builder: 'My Projects',
    nav_skills: 'Skills',
    nav_resume: 'Resume',
    nav_contact: 'Contact',
    typing_prefix: "I'm",
    hero_description: 'Frontend developer focused on clean UI, accessibility, and high performance. I build responsive interfaces for landing pages, dashboards, and portfolio websites.',
    btn_hire: 'Hire me',
    btn_cv: 'Download CV',
    stat_projects: 'Projects',
    stat_years: 'Years of experience',
    stat_responsive: 'Responsive layout',
    stat_support: 'Support & communication',
    services_title: 'Services',
    services_subtitle: 'Complete web interface services from idea to polished launch.',
    services_1_title: 'Landing Pages',
    services_1_desc: 'Modern one-page websites with strong visual hierarchy and conversion-focused blocks.',
    services_2_title: 'Portfolio Websites',
    services_2_desc: 'Personal brand websites that highlight your projects, skills, and contact details.',
    services_3_title: 'UI Redesign',
    services_3_desc: 'Refreshing outdated interfaces with better spacing, typography, and mobile usability.',
    services_4_title: 'Dashboard UI',
    services_4_desc: 'Clean admin panels with cards, tables, and responsive structure.',
    services_5_title: 'E-commerce Frontend',
    services_5_desc: 'Product grids, promo sections, and clear user flow for online stores.',
    services_6_title: 'Website Maintenance',
    services_6_desc: 'Bug fixing, block updates, speed improvements, and continuous UI enhancement.',
    projects_title: 'Projects',
    projects_subtitle: 'Selected work with different interface structures and goals.',
    project_1_tag: 'Dashboard',
    project_1_title: 'Admin Dashboard',
    project_1_desc: 'Responsive admin panel with metric cards and order tables.',
    project_1_point_1: 'Orders table with filtering',
    project_1_point_2: 'Dark/light theme switch',
    project_2_tag: 'Landing',
    project_2_title: 'Product Landing',
    project_2_desc: 'Commercial landing page with hero, benefits, and CTA sections.',
    project_2_point_1: 'Conversion-focused sections',
    project_2_point_2: 'Responsive from 320px',
    project_3_tag: 'Portfolio',
    project_3_title: 'Personal Portfolio',
    project_3_desc: 'Minimal portfolio site with themes, i18n, and contact form.',
    project_3_point_1: 'RU/EN language switch',
    project_3_point_2: 'SEO and Open Graph tags',
    project_4_tag: 'Shop UI',
    project_4_title: 'Shop UI Concept',
    project_4_desc: 'Product catalog with filters, cards, and featured block.',
    project_4_point_1: 'Product card layouts',
    project_4_point_2: 'Filter and sorting controls',
    project_5_tag: 'Analytics',
    project_5_title: 'Analytics Page',
    project_5_desc: 'Analytics page with chart placeholders and informative widgets.',
    project_5_point_1: 'KPI summary cards',
    project_5_point_2: 'Recent events table',
    project_6_tag: 'Contact',
    project_6_title: 'Contact Form UX',
    project_6_desc: 'User-friendly contact flow with validation and clear feedback.',
    project_6_point_1: 'Inline validation messages',
    project_6_point_2: 'Clean UX submission flow',
    project_code: 'GitHub',
    project_live: 'Live',
    project_case: 'Case Study',
    auth_section_title: 'Login & Registration',
    auth_section_subtitle: 'Create an account or login to manage your projects.',
    builder_title: 'My Projects',
    builder_subtitle: 'Add and manage your projects after login.',
    auth_title: 'Register / login',
    auth_name_label: 'Name',
    auth_email_label: 'Email',
    auth_password_label: 'Password',
    auth_register_btn: 'Register',
    auth_login_btn: 'Login',
    auth_logged_as: 'You are logged in as:',
    auth_logout_btn: 'Logout',
    my_projects_title: 'Create your project',
    my_projects_note: 'After login you can add projects and store them in database.',
    my_projects_empty: 'You do not have projects yet.',
    up_title_label: 'Project title',
    up_desc_label: 'Description',
    up_stack_label: 'Stack',
    up_live_label: 'Live URL',
    up_code_label: 'GitHub URL',
    up_add_btn: 'Add project',
    my_project_code: 'Code',
    my_project_live: 'Live',
    my_project_remove: 'Remove',
    skills_title: 'Skills',
    skills_subtitle: 'Technologies and tools I use in real-world projects.',
    skill_responsive: 'Responsive Design',
    stack_title: 'Tech Stack',
    education_title: 'Education',
    education_1_title: 'Computer Science - BSc',
    education_1_desc: 'State University, 2018 - 2022',
    education_2_title: 'Frontend Bootcamp',
    education_2_desc: 'Advanced HTML, CSS, JavaScript, UI components, and real-world projects.',
    education_3_title: 'Continuous Learning',
    education_3_desc: 'Weekly practice through challenges, open-source examples, and mini projects.',
    experience_title: 'Experience',
    experience_1_title: 'Frontend Developer',
    experience_1_desc: 'Built reusable UI blocks and improved marketing page performance.',
    experience_2_title: 'Freelance Web Designer',
    experience_2_desc: 'Delivered websites for personal brands, small businesses, and online portfolios.',
    experience_3_title: 'UI Support Engineer',
    experience_3_desc: 'Fixed layout bugs, accessibility issues, and cross-browser problems.',
    resume_title: 'Resume',
    resume_subtitle: 'Short profile, skills and achievements in one place.',
    resume_summary_title: 'Profile',
    resume_summary_text: 'Frontend developer focused on clarity, speed, and responsive behavior.',
    resume_download: 'Download CV',
    resume_highlights_title: 'Key Achievements',
    resume_point_1: 'Optimized page loading time by up to 40%.',
    resume_point_2: 'Built 20+ responsive pages.',
    resume_point_3: 'Maintained and improved production UI.',
    testimonials_title: 'Testimonials',
    testimonials_1_text: '"Roman delivered frontend tasks quickly and polished responsive behavior."',
    testimonials_1_name: 'Anna, Project Manager',
    testimonials_2_text: '"Great communication and clean code. The blocks are easy to scale."',
    testimonials_2_name: 'Ilya, Product Designer',
    testimonials_3_text: '"The website became faster and visually stronger after redesign."',
    testimonials_3_name: 'Marta, Small Business Owner',
    contact_title: 'Contact',
    contact_subtitle: 'Fill the form and I will reply soon.',
    contact_info_title: 'Get in touch',
    contact_email: 'Email: roman@example.com',
    contact_phone: 'Phone: +373 79 244 020',
    contact_location: 'Location: Balti, Moldova',
    form_name_label: 'Name',
    form_email_label: 'Email',
    form_message_label: 'Message',
    form_submit: 'Send',
    form_note: 'The form sends your message via FormSubmit.',
    footer_text: 'Roman. All rights reserved.',
    msg_name_required: 'Please enter your name.',
    msg_email_required: 'Please enter your email.',
    msg_email_invalid: 'Please enter a valid email.',
    msg_message_required: 'Please enter your message.',
    msg_auth_fill_fields: 'Please fill in email and password.',
    msg_auth_name_required: 'Please enter your name to register.',
    msg_auth_email_invalid: 'Please enter a valid email.',
    msg_auth_password_short: 'Password must be at least 6 characters.',
    msg_auth_user_exists: 'User with this email already exists.',
    msg_auth_register_success: 'Registration successful. You are now logged in.',
    msg_auth_check_email: 'Check your email and confirm registration, then login.',
    msg_auth_login_success: 'Login successful.',
    msg_auth_wrong_credentials: 'Wrong email or password.',
    msg_auth_logged_out: 'You are logged out.',
    msg_auth_request_error: 'Auth request failed. Try again.',
    msg_supabase_missing: 'Fill SUPABASE_URL and SUPABASE_ANON_KEY in supabase-config.js.',
    msg_project_login_required: 'Please login first.',
    msg_project_title_required: 'Please enter project title.',
    msg_project_desc_required: 'Please enter project description.',
    msg_project_added: 'Project added.',
    msg_project_deleted: 'Project removed.',
    msg_project_load_error: 'Could not load projects.',
    msg_project_save_error: 'Could not save project.',
    msg_project_delete_error: 'Could not delete project.'
};

const enHtmlDict = {
    hero_title: "Hi, it's <span>Roman</span>"
};

const enPlaceholderDict = {
    form_name_ph: 'Your name',
    form_email_ph: 'example@email.com',
    form_message_ph: 'Tell me about your project',
    auth_name_ph: 'Your name (for register)',
    auth_email_ph: 'you@email.com',
    auth_password_ph: 'At least 6 characters',
    up_title_ph: 'Example: Crypto Dashboard',
    up_desc_ph: 'Short summary of the task and result',
    up_stack_ph: 'HTML • CSS • JS',
    up_live_ph: 'https://...',
    up_code_ph: 'https://github.com/...'
};

const rolesByLang = {
    ru: (typedRole.dataset.rolesRu || 'Developer').split('|'),
    en: (typedRole.dataset.rolesEn || 'Developer').split('|')
};

const SUPABASE_URL = window.SUPABASE_URL || '';
const SUPABASE_ANON_KEY = window.SUPABASE_ANON_KEY || '';
const SIDEBAR_OPEN_KEY = 'portfolio_sidebar_open';
const SIDEBAR_COLLAPSED_KEY = 'portfolio_sidebar_collapsed';

const resolveInitialLanguage = () => {
    const saved = localStorage.getItem('portfolio-language');
    if (saved === 'ru' || saved === 'en') {
        return saved;
    }
    const browserLang = (navigator.language || 'en').toLowerCase();
    return browserLang.startsWith('ru') ? 'ru' : 'en';
};

let currentLanguage = resolveInitialLanguage();
let roleIntervalId = null;
let currentUser = null;

const supabaseClient = (
    window.supabase
    && typeof window.supabase.createClient === 'function'
    && SUPABASE_URL
    && SUPABASE_ANON_KEY
) ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

const isDesktopViewport = () => window.innerWidth > 1050;

const resolveInitialSidebarOpen = () => {
    const saved = localStorage.getItem(SIDEBAR_OPEN_KEY);
    if (saved === '1' || saved === '0') {
        return saved === '1';
    }
    return false;
};

const resolveInitialSidebarCollapsed = () => {
    const saved = localStorage.getItem(SIDEBAR_COLLAPSED_KEY);
    return saved === '1';
};

const syncSidebarControls = () => {
    const isDesktop = isDesktopViewport();
    const isOpen = document.body.classList.contains('sidebar-open');
    const isCollapsed = document.body.classList.contains('sidebar-collapsed');
    const expanded = isDesktop ? !isCollapsed : isOpen;

    if (sidebarToggle) {
        sidebarToggle.setAttribute('aria-expanded', String(expanded));
        sidebarToggle.setAttribute('aria-label', expanded ? 'Collapse sidebar' : 'Expand sidebar');
    }

    if (sidebarOverlay) {
        sidebarOverlay.setAttribute('aria-hidden', String(!isOpen));
    }
};

const setSidebarOpen = (isOpen, persist = true) => {
    document.body.classList.toggle('sidebar-open', isOpen);
    if (persist && !isDesktopViewport()) {
        localStorage.setItem(SIDEBAR_OPEN_KEY, isOpen ? '1' : '0');
    }
    syncSidebarControls();
};

const setSidebarCollapsed = (isCollapsed, persist = true) => {
    document.body.classList.toggle('sidebar-collapsed', isCollapsed);
    if (persist) {
        localStorage.setItem(SIDEBAR_COLLAPSED_KEY, isCollapsed ? '1' : '0');
    }
    syncSidebarControls();
};

const initSidebarByViewport = () => {
    if (isDesktopViewport()) {
        setSidebarOpen(true, false);
        setSidebarCollapsed(resolveInitialSidebarCollapsed(), false);
        return;
    }
    setSidebarCollapsed(false, false);
    setSidebarOpen(resolveInitialSidebarOpen(), false);
};

const openAuthModal = () => {
    if (!authModal) return;
    authModal.classList.add('is-open');
    authModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('auth-modal-open');
};

const closeAuthModal = () => {
    if (!authModal) return;
    authModal.classList.remove('is-open');
    authModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('auth-modal-open');
};

const t = (key, fallback = '') => {
    const dict = currentLanguage === 'en' ? enTextDict : ruTextDict;
    return dict[key] ?? ruTextDict[key] ?? fallback;
};

const setMessage = (node, text, isError = false) => {
    if (!node) return;
    node.textContent = text || '';
    node.style.color = isError ? '#d95353' : '';
};

const escapeHtml = (value) => String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

const clearAuthFields = () => {
    authNameInput.value = '';
    authEmailInput.value = '';
    authPasswordInput.value = '';
};

const getAuthErrorMessage = (error, fallbackKey) => {
    const message = (error?.message || '').toLowerCase();
    if (message.includes('already')) return t('msg_auth_user_exists');
    if (message.includes('invalid login') || message.includes('invalid credentials')) {
        return t('msg_auth_wrong_credentials');
    }
    return t(fallbackKey);
};

const resolveCurrentUser = async () => {
    if (!supabaseClient) {
        currentUser = null;
        return;
    }

    const { data, error } = await supabaseClient.auth.getUser();
    if (error || !data?.user) {
        currentUser = null;
        return;
    }

    currentUser = data.user;
};

const renderMyProjects = async () => {
    if (!myProjectsList || !myProjectsEmpty) return;

    if (!supabaseClient) {
        myProjectsList.innerHTML = '';
        myProjectsEmpty.textContent = t('msg_supabase_missing');
        myProjectsEmpty.hidden = false;
        return;
    }

    if (!currentUser) {
        myProjectsList.innerHTML = '';
        myProjectsEmpty.textContent = t('msg_project_login_required');
        myProjectsEmpty.hidden = false;
        return;
    }

    const { data, error } = await supabaseClient
        .from('projects')
        .select('id, title, description, stack, live_url, code_url, created_at')
        .eq('user_id', currentUser.id)
        .order('created_at', { ascending: false });

    if (error) {
        myProjectsList.innerHTML = '';
        myProjectsEmpty.textContent = t('msg_project_load_error');
        myProjectsEmpty.hidden = false;
        setMessage(projectMessage, t('msg_project_load_error'), true);
        return;
    }

    const list = data || [];

    if (list.length === 0) {
        myProjectsList.innerHTML = '';
        myProjectsEmpty.textContent = t('my_projects_empty');
        myProjectsEmpty.hidden = false;
        return;
    }

    myProjectsEmpty.hidden = true;

    myProjectsList.innerHTML = list.map((item) => {
        const liveLink = item.live_url
            ? `<a href="${escapeHtml(item.live_url)}" target="_blank" rel="noopener">${t('my_project_live')}</a>`
            : '';
        const codeLink = item.code_url
            ? `<a href="${escapeHtml(item.code_url)}" target="_blank" rel="noopener">${t('my_project_code')}</a>`
            : '';

        return `
            <article class="my-project-item">
                <h4>${escapeHtml(item.title)}</h4>
                <p>${escapeHtml(item.description)}</p>
                <div class="my-project-meta">${escapeHtml(item.stack || 'HTML • CSS • JS')}</div>
                <div class="my-project-actions">
                    ${codeLink}
                    ${liveLink}
                    <button type="button" data-delete-project="${escapeHtml(item.id)}">${t('my_project_remove')}</button>
                </div>
            </article>
        `;
    }).join('');
};

const updateAuthUI = () => {
    if (!authSession || !authForm) return;

    if (!supabaseClient) {
        authSession.hidden = true;
        authForm.hidden = false;
        authUserName.textContent = '-';

        const authControls = authForm.querySelectorAll('input, button');
        authControls.forEach((control) => {
            control.disabled = true;
        });

        const projectControls = userProjectForm.querySelectorAll('input, textarea, button');
        projectControls.forEach((control) => {
            control.disabled = true;
        });

        setMessage(authMessage, t('msg_supabase_missing'), true);
        renderMyProjects();
        return;
    }

    const authControls = authForm.querySelectorAll('input, button');
    authControls.forEach((control) => {
        control.disabled = false;
    });

    const isLogged = Boolean(currentUser);
    authSession.hidden = !isLogged;
    authForm.hidden = isLogged;

    if (isLogged) {
        authUserName.textContent = currentUser.user_metadata?.name || currentUser.email || '-';
    } else {
        authUserName.textContent = '-';
    }

    const controls = userProjectForm.querySelectorAll('input, textarea, button');
    controls.forEach((control) => {
        control.disabled = !isLogged;
    });

    renderMyProjects();
};

const applyLanguage = (lang) => {
    const textDict = lang === 'en' ? enTextDict : ruTextDict;
    const htmlDict = lang === 'en' ? enHtmlDict : ruHtmlDict;
    const placeholderDict = lang === 'en' ? enPlaceholderDict : ruPlaceholderDict;

    document.documentElement.lang = lang;
    document.title = lang === 'en' ? 'Roman | Portfolio' : ruPageTitle;

    textNodes.forEach((node) => {
        const key = node.dataset.i18n;
        if (textDict[key] !== undefined) {
            node.textContent = textDict[key];
        }
    });

    htmlNodes.forEach((node) => {
        const key = node.dataset.i18nHtml;
        if (htmlDict[key] !== undefined) {
            node.innerHTML = htmlDict[key];
        }
    });

    placeholderNodes.forEach((node) => {
        const key = node.dataset.i18nPlaceholder;
        if (placeholderDict[key] !== undefined) {
            node.setAttribute('placeholder', placeholderDict[key]);
        }
    });

    langToggle.textContent = lang === 'ru' ? 'EN' : 'RU';
    langToggle.setAttribute('aria-label', 'Switch language');

    if (roleIntervalId) {
        clearInterval(roleIntervalId);
    }

    const roleList = rolesByLang[lang] || rolesByLang.ru;
    let roleIndex = 0;
    typedRole.textContent = roleList[roleIndex];
    roleIntervalId = setInterval(() => {
        roleIndex = (roleIndex + 1) % roleList.length;
        typedRole.textContent = roleList[roleIndex];
    }, 2400);

    currentLanguage = lang;
    localStorage.setItem('portfolio-language', lang);
    renderMyProjects();
    if (currentUser) {
        authUserName.textContent = currentUser.user_metadata?.name || currentUser.email || '-';
    }
};

const applyTheme = (theme) => {
    const isLight = theme === 'light';
    document.body.classList.toggle('light-theme', isLight);
    themeToggle.innerHTML = isLight
        ? '<i class="fa-regular fa-moon"></i>'
        : '<i class="fa-regular fa-sun"></i>';
    themeToggle.setAttribute('aria-label', 'Switch theme');
    localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');
};

const updateActiveTabByScroll = () => {
    let currentSection = sections[0];

    sections.forEach((section) => {
        const top = section.offsetTop - 140;
        if (window.scrollY >= top) {
            currentSection = section;
        }
    });

    if (!currentSection) return;

    navLinks.forEach((link) => {
        const isActive = link.getAttribute('href') === `#${currentSection.id}`;
        link.classList.toggle('active', isActive);
    });
};

const initScrollReveal = () => {
    const targets = [...document.querySelectorAll('.reveal-on-scroll')];
    targets.forEach((el) => el.classList.add('reveal'));

    if (!('IntersectionObserver' in window)) {
        targets.forEach((el) => el.classList.add('visible'));
        return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.16 });

    targets.forEach((el) => observer.observe(el));
};

const setError = (fieldName, message) => {
    const node = document.querySelector(`.error-text[data-error="${fieldName}"]`);
    if (node) {
        node.textContent = message || '';
    }
};

const clearFormErrors = () => {
    ['name', 'email', 'message'].forEach((key) => setError(key, ''));
};

const getValidationMessages = () => ({
    nameRequired: t('msg_name_required', 'Please enter your name.'),
    emailRequired: t('msg_email_required', 'Please enter your email.'),
    emailInvalid: t('msg_email_invalid', 'Please enter a valid email.'),
    messageRequired: t('msg_message_required', 'Please enter your message.')
});

const validateContactForm = () => {
    const messages = getValidationMessages();
    const nameValue = fieldName.value.trim();
    const emailValue = fieldEmail.value.trim();
    const messageValue = fieldMessage.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let isValid = true;
    clearFormErrors();

    if (!nameValue) {
        setError('name', messages.nameRequired);
        isValid = false;
    }
    if (!emailValue) {
        setError('email', messages.emailRequired);
        isValid = false;
    } else if (!emailPattern.test(emailValue)) {
        setError('email', messages.emailInvalid);
        isValid = false;
    }
    if (!messageValue) {
        setError('message', messages.messageRequired);
        isValid = false;
    }

    return isValid;
};

const registerUser = async () => {
    const name = authNameInput.value.trim();
    const email = authEmailInput.value.trim().toLowerCase();
    const password = authPasswordInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!supabaseClient) {
        setMessage(authMessage, t('msg_supabase_missing'), true);
        return;
    }

    if (!email || !password) {
        setMessage(authMessage, t('msg_auth_fill_fields'), true);
        return;
    }
    if (!name) {
        setMessage(authMessage, t('msg_auth_name_required'), true);
        return;
    }
    if (!emailPattern.test(email)) {
        setMessage(authMessage, t('msg_auth_email_invalid'), true);
        return;
    }
    if (password.length < 6) {
        setMessage(authMessage, t('msg_auth_password_short'), true);
        return;
    }

    const { data, error } = await supabaseClient.auth.signUp({
        email,
        password,
        options: {
            data: { name }
        }
    });

    if (error) {
        setMessage(authMessage, getAuthErrorMessage(error, 'msg_auth_request_error'), true);
        return;
    }

    currentUser = data?.session?.user || null;
    clearAuthFields();
    setMessage(authMessage, currentUser ? t('msg_auth_register_success') : t('msg_auth_check_email'));
    updateAuthUI();
};

const loginUser = async () => {
    const email = authEmailInput.value.trim().toLowerCase();
    const password = authPasswordInput.value.trim();

    if (!supabaseClient) {
        setMessage(authMessage, t('msg_supabase_missing'), true);
        return;
    }

    if (!email || !password) {
        setMessage(authMessage, t('msg_auth_fill_fields'), true);
        return;
    }

    const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
    if (error) {
        setMessage(authMessage, getAuthErrorMessage(error, 'msg_auth_request_error'), true);
        return;
    }

    await resolveCurrentUser();
    clearAuthFields();
    setMessage(authMessage, t('msg_auth_login_success'));
    updateAuthUI();
};

const logoutUser = async () => {
    if (!supabaseClient) {
        setMessage(authMessage, t('msg_supabase_missing'), true);
        return;
    }

    const { error } = await supabaseClient.auth.signOut();
    if (error) {
        setMessage(authMessage, t('msg_auth_request_error'), true);
        return;
    }

    currentUser = null;
    setMessage(authMessage, t('msg_auth_logged_out'));
    setMessage(projectMessage, '');
    updateAuthUI();
};

const addUserProject = async () => {
    if (!supabaseClient) {
        setMessage(projectMessage, t('msg_supabase_missing'), true);
        return;
    }

    if (!currentUser) {
        setMessage(projectMessage, t('msg_project_login_required'), true);
        return;
    }

    const title = upTitle.value.trim();
    const description = upDesc.value.trim();
    const stack = upStack.value.trim();
    const liveUrl = upLive.value.trim();
    const codeUrl = upCode.value.trim();

    if (!title) {
        setMessage(projectMessage, t('msg_project_title_required'), true);
        return;
    }
    if (!description) {
        setMessage(projectMessage, t('msg_project_desc_required'), true);
        return;
    }

    const { error } = await supabaseClient
        .from('projects')
        .insert([{
            user_id: currentUser.id,
            title,
            description,
            stack: stack || 'HTML • CSS • JS',
            live_url: liveUrl || null,
            code_url: codeUrl || null
        }]);

    if (error) {
        setMessage(projectMessage, t('msg_project_save_error'), true);
        return;
    }

    userProjectForm.reset();
    setMessage(projectMessage, t('msg_project_added'));
    renderMyProjects();
};

if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}

if (sidebarToggle) {
    sidebarToggle.addEventListener('click', () => {
        if (isDesktopViewport()) {
            const isCollapsed = document.body.classList.contains('sidebar-collapsed');
            setSidebarCollapsed(!isCollapsed);
            return;
        }
        const isOpen = document.body.classList.contains('sidebar-open');
        setSidebarOpen(!isOpen);
    });
}

if (sidebarClose) {
    sidebarClose.addEventListener('click', () => {
        if (!isDesktopViewport()) {
            setSidebarOpen(false);
        }
    });
}

if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', () => {
        if (!isDesktopViewport()) {
            setSidebarOpen(false);
        }
    });
}

authOpenLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
        event.preventDefault();
        if (!isDesktopViewport()) {
            setSidebarOpen(false);
        }
        openAuthModal();
    });
});

if (authModalClose) {
    authModalClose.addEventListener('click', closeAuthModal);
}

if (authModalBackdrop) {
    authModalBackdrop.addEventListener('click', closeAuthModal);
}

document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;

    if (authModal?.classList.contains('is-open')) {
        closeAuthModal();
        return;
    }

    if (!isDesktopViewport() && document.body.classList.contains('sidebar-open')) {
        setSidebarOpen(false);
    }
});

navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        if (link.dataset.openAuthModal === 'true') {
            return;
        }
        navLinks.forEach((item) => item.classList.remove('active'));
        link.classList.add('active');
        if (window.innerWidth <= 1050) {
            setSidebarOpen(false);
        }
    });
});

langToggle.addEventListener('click', () => {
    const nextLang = currentLanguage === 'ru' ? 'en' : 'ru';
    applyLanguage(nextLang);
});

themeToggle.addEventListener('click', () => {
    const nextTheme = document.body.classList.contains('light-theme') ? 'dark' : 'light';
    applyTheme(nextTheme);
});

if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
        if (!validateContactForm()) {
            event.preventDefault();
        }
    });

    [fieldName, fieldEmail, fieldMessage].forEach((field) => {
        field.addEventListener('input', () => setError(field.id, ''));
    });
}

if (registerBtn) {
    registerBtn.addEventListener('click', registerUser);
}
if (loginBtn) {
    loginBtn.addEventListener('click', loginUser);
}
if (logoutBtn) {
    logoutBtn.addEventListener('click', logoutUser);
}
if (userProjectForm) {
    userProjectForm.addEventListener('submit', (event) => {
        event.preventDefault();
        addUserProject();
    });
}
if (myProjectsList) {
    myProjectsList.addEventListener('click', async (event) => {
        const target = event.target;
        if (!(target instanceof HTMLElement)) return;
        const projectId = target.dataset.deleteProject;
        if (!projectId || !currentUser || !supabaseClient) return;

        const { error } = await supabaseClient
            .from('projects')
            .delete()
            .eq('id', projectId)
            .eq('user_id', currentUser.id);

        if (error) {
            setMessage(projectMessage, t('msg_project_delete_error'), true);
            return;
        }

        setMessage(projectMessage, t('msg_project_deleted'));
        renderMyProjects();
    });
}

const handleBackToTopVisibility = () => {
    const shouldShow = window.scrollY > 550;
    backToTop.classList.toggle('show', shouldShow);
};

if (backToTop) {
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

initSidebarByViewport();
let wasDesktopViewport = isDesktopViewport();
const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
applyTheme(savedTheme);

const initApp = async () => {
    await resolveCurrentUser();
    updateAuthUI();
    applyLanguage(currentLanguage);
    initScrollReveal();
    updateActiveTabByScroll();
    handleBackToTopVisibility();

    if (supabaseClient) {
        supabaseClient.auth.onAuthStateChange(async (_event, session) => {
            currentUser = session?.user || null;
            updateAuthUI();
        });
    }
};

initApp();

window.addEventListener('scroll', () => {
    updateActiveTabByScroll();
    handleBackToTopVisibility();
});

window.addEventListener('resize', () => {
    const isDesktop = isDesktopViewport();
    if (isDesktop !== wasDesktopViewport) {
        wasDesktopViewport = isDesktop;
        initSidebarByViewport();
    }
});
