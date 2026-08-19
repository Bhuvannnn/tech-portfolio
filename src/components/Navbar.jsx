import { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import { Link } from 'react-scroll';

const NAV_SECTIONS = ['about', 'education', 'experience', 'projects', 'contact'];

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [activeSection, setActiveSection] = useState('');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleResumeClick = () => {
        window.open('/Bhuvan%20Resume.pdf', '_blank');
    };

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);

            const totalScroll = document.documentElement.scrollTop;
            const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            setScrollProgress(windowHeight > 0 ? (totalScroll / windowHeight) * 100 : 0);

            const sectionMap = {
                about: 'about',
                education: 'education',
                experience: 'experience',
                projects: 'projects',
                contact: 'contact',
            };

            const sectionIds = ['about', 'education', 'experience', 'projects', 'contact'];
            for (const sectionId of sectionIds) {
                const element = document.getElementById(sectionId);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= 100 && rect.bottom >= 100) {
                        setActiveSection(sectionMap[sectionId]);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollTarget = (section) =>
        section === 'about' ? 'about-content' : section;

    const navItemClass = (active) =>
        `relative py-1 cursor-pointer transition-colors duration-200 ${
            active
                ? 'text-ink'
                : 'text-ink-subtle hover:text-ink'
        }`;

    return (
        <>
            <div className="fixed top-0 left-0 w-full h-px bg-[#7C9A9A]/15 z-50 pointer-events-none">
                <div
                    className="h-full bg-gradient-to-r from-[#7C9A9A] via-[#D4A5A5] to-[#A8B8D1] transition-all duration-300 ease-out"
                    style={{ width: `${scrollProgress}%` }}
                />
            </div>

            <nav
                className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
                    isScrolled || mobileMenuOpen
                        ? 'bg-white/70 backdrop-blur-md border-b border-[#7C9A9A]/15'
                        : 'bg-transparent'
                }`}
            >
                <div className="max-w-6xl mx-auto px-4 sm:px-6">
                    <div className="flex items-center justify-between h-14">
                        <Link
                            to="about-content"
                            smooth
                            duration={500}
                            offset={-80}
                            className="type-nav text-ink hover:text-[#5A7A7A] transition-colors cursor-pointer"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            bhuvan
                        </Link>

                        <button
                            type="button"
                            className="md:hidden text-ink p-2 -mr-2 focus:outline-none hover:text-[#7C9A9A] transition-colors"
                            onClick={() => setMobileMenuOpen((open) => !open)}
                            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                            aria-expanded={mobileMenuOpen}
                        >
                            {mobileMenuOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
                        </button>

                        <div className="hidden md:flex items-center gap-6 lg:gap-7 type-nav">
                            {NAV_SECTIONS.map((section) => (
                                <div key={section} className={navItemClass(activeSection === section)}>
                                    <Link
                                        to={scrollTarget(section)}
                                        smooth
                                        duration={500}
                                        offset={-80}
                                        className="block"
                                        onSetActive={() => setActiveSection(section)}
                                    >
                                        {section.charAt(0).toUpperCase() + section.slice(1)}
                                    </Link>
                                    {activeSection === section && (
                                        <span className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-[#7C9A9A] to-[#A8B8D1]" />
                                    )}
                                </div>
                            ))}
                            <button
                                type="button"
                                onClick={handleResumeClick}
                                className="text-ink-subtle hover:text-ink transition-colors border-l border-[#7C9A9A]/25 pl-6"
                            >
                                Resume
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {mobileMenuOpen && (
                <div className="fixed top-14 left-0 right-0 bg-white/90 backdrop-blur-md border-b border-[#7C9A9A]/15 z-30 py-3 px-4 md:hidden">
                    <div className="max-w-6xl mx-auto flex flex-col type-nav">
                        {NAV_SECTIONS.map((section) => (
                            <Link
                                key={section}
                                to={scrollTarget(section)}
                                smooth
                                duration={500}
                                offset={-80}
                                className={`py-2.5 border-b border-[#7C9A9A]/10 last:border-0 ${
                                    activeSection === section ? 'text-ink' : 'text-ink-subtle'
                                }`}
                                onSetActive={() => setActiveSection(section)}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {section.charAt(0).toUpperCase() + section.slice(1)}
                            </Link>
                        ))}
                        <button
                            type="button"
                            onClick={() => {
                                handleResumeClick();
                                setMobileMenuOpen(false);
                            }}
                            className="py-2.5 text-left text-ink-subtle hover:text-ink transition-colors"
                        >
                            Resume
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};

export default Navbar;
