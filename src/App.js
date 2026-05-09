import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Code, Mail, Linkedin, Github, Smartphone, Link, FileText, Briefcase, GraduationCap } from 'lucide-react';
import { send } from '@emailjs/browser';
import profileImg from './profile-image.jpg';

// --- PERSONALIZED DATA (REDUCED & CONCISE) ---

// Project data updated and simplified
const PROJECTS = [
    {
        id: 1,
        title: 'Al-Noor Foundation: Full-Stack Deployment',
        description: 'Developed a fully responsive, high-performance web presence (UI/UX, structuring, and deployment). Delivered polished, reliable web solutions that strengthened digital presence.',
        tags: ['HTML5', 'CSS3', 'JavaScript', 'Git', 'Deployment'],
        link: 'https://alnoorfoundation.online/',
        github: 'https://github.com/Abdulla7788',
    },
    {
        id: 2,
        title: 'System Integration Checking Tool',
        description: 'Internal utility created to validate modules and ensure smooth system functionality, guaranteeing reliable data flow between application components. Focus on robust testing.',
        tags: ['JavaScript', 'Testing', 'System Functionality', 'Git'],
        link: 'http://integrationcheckings.netlify.app/',
        github: 'https://github.com/Abdulla7788',
    },
];

// Skills consolidated for visual impact (removing less distinct terms like "HTML proficiency")
const SKILLS = [
    {
        category: 'Core Stack',
        items: ['React', 'Node.js', 'SQL', 'MongoDB', 'Full Stack Dev', 'JavaScript']
    },
    {
        category: 'Cybersecurity & Flow',
        items: ['Security Analysis', 'Threat Analysis', 'Network Security', 'Pentesting', 'Git', 'Version Control']
    },
    {
        category: 'Fundamentals',
        items: ['HTML5', 'CSS3', 'Responsive Design', 'Critical Thinking', 'Problem Solving', 'Leadership']
    },
];

// Education Data
const EDUCATION = {
    degree: 'B.Tech in Computer Science and Engineering',
    institute: 'Kakinada Institute of Eng. & Tech. | Graduated 2026',
};

// Placeholder Image (imported from `src`). Replace the file if needed.
const PROFILE_IMAGE_URL = profileImg;

// EmailJS configuration (temporarily hard-coded for local testing)
// Replace these with your real keys or revert to env vars after debugging.
const EMAILJS_SERVICE_ID = 'service_pmaei81';
const EMAILJS_TEMPLATE_ID = 'template_u6f27ek';
const EMAILJS_PUBLIC_KEY = 'sXf9WfXUVpom6BWJS';

// PLACEHOLDER FOR RESUME FILE (MUST BE REPLACED)
const RESUME_DOWNLOAD_URL = "/Abdulla_Shaik.pdf";


// --- UTILITY COMPONENTS ---

// 2. Project Card Component (Simplified)
const ProjectCard = ({ project }) => {
    const cardVariants = {
        initial: { opacity: 0, y: 50 },
        animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
        hover: { scale: 1.05, boxShadow: '0 15px 25px rgba(79, 70, 229, 0.2)' },
    };

    return (
        <motion.div
            variants={cardVariants}
            initial="initial"
            whileInView="animate"
            whileHover="hover"
            viewport={{ once: true, amount: 0.3 }}
            className="project-card"
        >
            <h3 className="card-title">{project.title}</h3>
            <p className="card-description">{project.description}</p>

            <div className="card-tags">
                {project.tags.map(tag => (
                    <span key={tag} className="tag-badge">
                        {tag}
                    </span>
                ))}
            </div>

            <div className="card-links">
                <a href={project.link} target="_blank" rel="noopener noreferrer"
                    className="btn btn-primary">
                    View Live
                </a>
                <a href={project.github} target="_blank" rel="noopener noreferrer"
                    className="btn btn-secondary">
                    <Code style={{ width: 16, height: 16, marginRight: 8 }} /> Repo
                </a>
            </div>
        </motion.div>
    );
};


// --- SECTIONS ---

// 3. Hero Section (Minimalist Intro)
const HeroSection = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.17, 0.67, 0.83, 0.67] } },
    };

    const handleResumeDownload = () => {
        if (RESUME_DOWNLOAD_URL === '#') {
            console.log("ACTION REQUIRED: Replace RESUME_DOWNLOAD_URL in App.jsx with a direct link to your resume PDF for the download button to work.");
        }
    };

    return (
        <motion.section
            id="hero"
            className="hero-section"
        >
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="hero-content"
            >
                {/* Profile Image */}
                <motion.img
                    variants={itemVariants}
                    src={PROFILE_IMAGE_URL}
                    alt="Abdulla Shaik Profile"
                    className="profile-image"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 100, delay: 0.1 }}
                />

                <motion.p variants={itemVariants} className="hero-subtitle">
                    ABDULLA SHAIK
                </motion.p>

                <motion.h1 variants={itemVariants} className="hero-title">
                    Secure Web Systems. <span className="highlight">Solved.</span>
                </motion.h1>

                <motion.p variants={itemVariants} className="hero-description">
                    <span className="highlight-text">Full Stack Developer</span> merging production-grade coding with critical <span className="highlight-text">Cybersecurity</span> analysis. Ready for challenging, real-world projects.
                </motion.p>

                <motion.div variants={itemVariants} className="hero-buttons">
                    <a
                        href="#projects"
                        className="btn btn-primary btn-large"
                    >
                        View Work
                    </a>

                    <a
                        href={RESUME_DOWNLOAD_URL}
                        download="Abdulla_Shaik_Resume.pdf"
                        onClick={handleResumeDownload}
                        className="btn btn-secondary btn-large"
                    >
                        <FileText style={{ width: 20, height: 20, marginRight: 8 }} /> Resume
                    </a>
                </motion.div>
            </motion.div>
        </motion.section>
    );
};

// 4. About Me Section (Consolidated into one modern layout)
const AboutSection = () => {
    const fadeUp = {
        initial: { opacity: 0, y: 50 },
        animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
    };

    return (
        <section id="about" className="about-section">
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    className="section-title"
                >
                    My Profile
                </motion.h2>

                <motion.div
                    variants={fadeUp}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true, amount: 0.3 }}
                    className="about-grid"
                >
                    {/* Column 1: Summary/Mission */}
                    <div className="about-card">
                        <Briefcase className="card-icon" />
                        <h3 className="card-title">Full Stack & Security Focus</h3>
                        <p className="card-content">
                            I am a <span className="highlight-text">Full Stack Developer</span> with a reliable work ethic, delivering quality and reliable results. I merge practical coding (JS/Node/React) with a deep interest in <span className="highlight-text">Cybersecurity</span>, focusing on building systems that are inherently secure.
                        </p>
                        <p className="card-note">
                            *Strong in <span className="highlight-text">critical thinking</span>, problem-solving, and thriving in high-pressure environments.*
                        </p>
                    </div>

                    {/* Column 2: Education & Activities */}
                    <div className="about-card">
                        <GraduationCap className="card-icon" />
                        <h3 className="card-title">Education & Leadership</h3>
                        <div className="edu-details">
                            <p className="edu-degree">{EDUCATION.degree}</p>
                            <p className="edu-institute">{EDUCATION.institute}</p>
                        </div>
                        <div className="activities-block">
                            <p className="activities-title">Other Activities</p>
                            <p className="activities-content">
                                NSS CO-ORDINATOR, TEAM MOBILIZER. Demonstrated proficient leading skills during academic programs.
                            </p>
                        </div>
                    </div>

                    {/* Column 3: Consolidated Skills */}
                    <div className="about-card">
                        <h3 className="card-title skill-title">Technical Expertise</h3>
                        <div className="skills-group">
                            {SKILLS.map((skillGroup, index) => (
                                <div key={skillGroup.category} className="skill-category-block">
                                    <h4 className="skill-category-title">
                                        {skillGroup.category}
                                    </h4>
                                    <div className="skill-list">
                                        {skillGroup.items.map(item => (
                                            <span key={item} className="skill-badge">
                                                {item}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};


// 5. Projects Section (Showcases Project Cards)
const ProjectsSection = () => (
    <section id="projects" className="projects-section">
        <div className="container">
            <motion.h2
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                className="section-title"
            >
                Project Showcase
            </motion.h2>
            <motion.p
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ delay: 0.1 }}
                className="section-subtitle"
            >
                Deployed projects demonstrating full-cycle development and robust integration.
            </motion.p>

            <motion.div className="projects-grid">
                {PROJECTS.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </motion.div>
        </div>
    </section>
);

// Note: `send`, `Mail`, and `motion` are imported at the top of this file.
// EmailJS IDs are read from environment variables at the top of the file.

const ContactSection = () => {

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);

        const fromName = formData.get('from_name');
        const fromEmail = formData.get('from_email');
        const message = formData.get('message');

        const subject = `Portfolio Contact from ${fromName}`;
        const body = `Name: ${fromName}\nEmail: ${fromEmail}\n\nMessage:\n${message}`;

        const mailtoLink = `mailto:shaikabdulla1199@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        window.location.href = mailtoLink;
        e.target.reset();
    };

    return (
        <section id="contact" className="contact-section">
            <div className="container contact-container">

                <motion.h2 className="section-title">Let's Connect</motion.h2>

                <motion.p className="section-subtitle">I am currently open to new opportunities. Send me a message!</motion.p>

                <motion.form onSubmit={handleSubmit} className="contact-form">

                    <div className="form-grid">
                        <input name="from_name" required className="form-input" placeholder="Your Name" />
                        <input name="from_email" type="email" required className="form-input" placeholder="Your Email" />
                    </div>

                    <textarea name="message" placeholder="Your Message" rows="5" required className="form-textarea" />

                    <motion.button type="submit" className="btn btn-submit" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Mail style={{ width: 20, height: 20, marginRight: 8 }} /> Send Message
                    </motion.button>

                </motion.form>
            </div>
        </section>
    );
};


// 7. Footer Component (Minimalist/Modern)
const Footer = () => (
    <footer className="main-footer">
        <div className="container footer-content">

            {/* Modern Contact Links Section */}
            <div className="footer-contact-links">

                <a
                    href="mailto:shaikabdulla1199@gmail.com"
                    className="footer-link"
                >
                    <Mail style={{ width: 20, height: 20 }} />
                    <span>shaikabdulla1199@gmail.com</span>
                </a>

                <a
                    href="tel:9059425548"
                    className="footer-link"
                >
                    <Smartphone style={{ width: 20, height: 20 }} />
                    <span>9059425548</span>
                </a>



            </div>

            {/* Social Links */}
            <div className="footer-social-links">
                <a href="https://www.linkedin.com/in/abdullashaik1/" target="_blank" rel="noopener noreferrer" className="social-icon">
                    <Linkedin style={{ width: 24, height: 24 }} />
                </a>
                <a href="https://github.com/Abdulla7788" target="_blank" rel="noopener noreferrer" className="social-icon">
                    <Github style={{ width: 24, height: 24 }} />
                </a>
            </div>

            {/* Copyright */}
            <p className="footer-copyright">
                © {new Date().getFullYear()} Abdulla Shaik.
            </p>
        </div>
    </footer>
);

// 8. Header Component (Navigation)
const Header = () => (
    <motion.header
        initial={{ y: -100, x: "-50%" }}
        animate={{ y: 0, x: "-50%" }}
        transition={{ type: "spring", stiffness: 120, damping: 20 }}
        className="main-header"
    >
        <nav className="container header-nav">
            <motion.div className="header-brand" whileHover={{ scale: 1.05 }}>
                <a href="#hero">ABDULLA</a>
            </motion.div>
            <div className="header-links">
                {['about', 'projects', 'contact'].map(id => (
                    <motion.a 
                        key={id} 
                        href={`#${id}`} 
                        className="nav-link"
                        whileHover={{ scale: 1.1, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        {id}
                    </motion.a>
                ))}
            </div>
        </nav>
    </motion.header>
);
// 9. Bubbles Background Component
const BubblesBackground = () => (
    <div className="bubbles-container">
        {[...Array(15)].map((_, i) => (
            <div key={i} className="bubble"></div>
        ))}
    </div>
);

// --- MAIN APPLICATION COMPONENT ---
export default function App() {

    // useEffect to ensure the dark class is always applied
    useEffect(() => {
        const root = document.documentElement;
        root.classList.add('dark-mode'); // Using 'dark-mode' class for scoping
        root.classList.remove('light');
        // Set favicon and apple-touch-icon at runtime from imported image in `src`
        try {
            const setIcon = (rel, href) => {
                let el = document.querySelector(`link[rel="${rel}"]`);
                if (!el) {
                    el = document.createElement('link');
                    el.rel = rel;
                    document.head.appendChild(el);
                }
                el.href = href;
            };

            setIcon('icon', PROFILE_IMAGE_URL);
            setIcon('apple-touch-icon', PROFILE_IMAGE_URL);
        } catch (e) {
            // non-fatal; favicon update is a best-effort behavior
            // eslint-disable-next-line no-console
            console.warn('Failed to set runtime favicon', e);
        }
    }, []);

    return (
        // The main container. All visual styles are now handled by the CSS below.
        <div className="portfolio-app-container">

            {/* 9. Global Styles/Theme Setup (CSS defined here) */}
            <BubblesBackground />
            <Header />

            <main className="pt-0">
                <HeroSection />
                <AboutSection />
                <ProjectsSection />
                <ContactSection />
            </main>

            <Footer />
        </div>
    );
}