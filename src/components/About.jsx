import { useEffect, useState } from 'react';
import { ABOUT_TEXT, CONTACT, JOBS, SOCIAL_LINKS } from '../constants';
import { BlurFade } from './BlurFade';
import profilePic from "../assets/BhuvanProfile.jpg";
import { 
    FaMapMarkerAlt, 
    FaEnvelope, 
    FaPhone, 
    FaGlobe,
    FaGithub,
    FaLinkedin,
    FaCode,
    FaLightbulb,
    FaClock,
    FaMars
} from "react-icons/fa";
import { HiCheckBadge } from "react-icons/hi2";

const About = () => {
    const sentences = ABOUT_TEXT.split('. ').filter(s => s.trim());
    const [currentTime, setCurrentTime] = useState('');

    // Get current local time
    useEffect(() => {
        const updateTime = () => {
            try {
                const timeZone = CONTACT.timeZone || 'America/Los_Angeles';
                const now = new Date();
                const formatter = new Intl.DateTimeFormat('en-US', {
                    timeZone: timeZone,
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: false
                });
                const timeStr = formatter.format(now);
                setCurrentTime(timeStr);
            } catch (e) {
                setCurrentTime('');
            }
        };
        updateTime();
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    const getJobIcon = (title) => {
        if (/(founder|co-founder|founding)/i.test(title)) {
            return <FaLightbulb className="w-4 h-4" />;
        }
        if (/(developer|engineer)/i.test(title)) {
            return <FaCode className="w-4 h-4" />;
        }
        return <FaCode className="w-4 h-4" />;
    };

    const getSocialIcon = (iconName) => {
        switch (iconName) {
            case 'github':
                return <FaGithub className="w-5 h-5" />;
            case 'linkedin':
                return <FaLinkedin className="w-5 h-5" />;
            default:
                return null;
        }
    };

    return (
        <section id='about' className="relative corporate-section pb-4 sm:pb-8">
            <div id="about-content" className="max-w-6xl mx-auto w-full">
                <BlurFade direction="up" duration={0.7}>
                    <h2 className="corporate-heading">About Me</h2>
                </BlurFade>
            </div>

            {/* Document frame starts at the first card so no stray rule sits above the heading */}
            <div className="border-x border-[#7C9A9A]/30">
                <div className="max-w-6xl mx-auto w-full">

                    {/* Profile Header */}
                    <div className="corporate-card screen-line-before screen-line-after border-x border-[#7C9A9A]/30">
                        <div className="flex border-b border-[#7C9A9A]/30">
                            <div className="shrink-0 border-r border-[#7C9A9A]/30 relative">
                                <div className="mx-0.5 my-0.75">
                                    <img
                                        className="size-32 rounded-full ring-1 ring-slate-200 dark:ring-slate-700 ring-offset-2 ring-offset-white dark:ring-offset-slate-900 select-none sm:size-40"
                                        alt="Bhuvan Shah's avatar"
                                            src={profilePic} 
                                    />
                                </div>
                            </div>

                            <div className="flex flex-1 flex-col">
                                <div className="flex grow items-end pb-1 pl-4">
                                    <div className="line-clamp-1 font-mono text-xs text-slate-300 dark:text-slate-700 select-none max-sm:hidden">
                                        San Francisco Bay Area, CA
                                    </div>
                                </div>

                                <div className="border-t border-[#7C9A9A]/30">
                                    <div className="flex items-center gap-2 pl-4">
                                        <h1 className="-translate-y-px font-display text-[2rem] font-semibold tracking-tight text-ink">
                                            Bhuvan Shah
                                        </h1>
                                        <HiCheckBadge className="size-4.5 text-blue-500 select-none" aria-label="Verified" />
                                    </div>

                                    <div className="h-12.5 border-t border-[#7C9A9A]/30 py-1 pl-4 sm:h-9">
                                        <div className="font-mono type-body-sm text-ink-subtle">
                                            AI Agents & Systems
                                        </div>
                                    </div>
                                </div>
                            </div>
                                    </div>
                                </div>

                    {/* Separator */}
                    <div className="relative flex h-8 w-full border-x border-[#7C9A9A]/30">
                        <div 
                            className="absolute -left-[100vw] -z-1 h-8 w-[200vw] opacity-56 dark:opacity-40"
                            style={{
                                backgroundImage: 'repeating-linear-gradient(315deg, rgb(226 232 240) 0, rgb(226 232 240) 1px, transparent 0, transparent 50%)',
                                backgroundSize: '10px 10px'
                            }}
                        ></div>
                        <div 
                            className="absolute -left-[100vw] -z-1 h-8 w-[200vw] opacity-0 dark:opacity-40 hidden dark:block"
                            style={{
                                backgroundImage: 'repeating-linear-gradient(315deg, rgb(51 65 85) 0, rgb(51 65 85) 1px, transparent 0, transparent 50%)',
                                backgroundSize: '10px 10px'
                            }}
                        ></div>
                    </div>
                    
                    {/* Overview Section */}
                    <div className="corporate-card screen-line-before screen-line-after border-x border-[#7C9A9A]/30">
                        <div className="p-4 space-y-2.5">
                            {/* Job Titles */}
                            {JOBS && JOBS.map((job, index) => (
                                <div key={index} className="flex items-center gap-4 font-mono text-base">
                                    <div className="flex size-6 shrink-0 items-center justify-center rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-slate-800 ring-1 ring-slate-200 dark:ring-slate-700 ring-offset-1 ring-offset-white dark:ring-offset-slate-900">
                                        {getJobIcon(job.title)}
                                    </div>
                                    <p className="text-balance text-slate-700 dark:text-slate-300">
                                        {job.title} @ <span className="font-medium underline-offset-4 hover:underline">{job.company}</span>
                                    </p>
                                </div>
                            ))}

                            {/* Contact Info Grid */}
                            <div className="grid gap-x-12 gap-y-2.5 sm:grid-cols-2 pt-2">
                                {/* Location */}
                                <div className="flex items-center gap-4 font-mono text-base">
                                    <div className="flex size-6 shrink-0 items-center justify-center rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-slate-800 ring-1 ring-slate-200 dark:ring-slate-700 ring-offset-1 ring-offset-white dark:ring-offset-slate-900">
                                        <FaMapMarkerAlt className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                                    </div>
                                    <p className="text-balance text-slate-700 dark:text-slate-300">
                                        <a 
                                            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address)}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="underline-offset-4 hover:underline"
                                        >
                                            {CONTACT.address}
                                        </a>
                                    </p>
                                </div>

                                {/* Time */}
                                {currentTime && (
                                    <div className="flex items-center gap-4 font-mono text-base">
                                        <div className="flex size-6 shrink-0 items-center justify-center rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-slate-800 ring-1 ring-slate-200 dark:ring-slate-700 ring-offset-1 ring-offset-white dark:ring-offset-slate-900">
                                            <FaClock className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                                        </div>
                                        <p className="text-balance text-slate-700 dark:text-slate-300">
                                            {currentTime}
                                        </p>
                                    </div>
                                )}

                                {/* Phone */}
                                {CONTACT.phone && (
                                    <div className="flex items-center gap-4 font-mono text-base">
                                        <div className="flex size-6 shrink-0 items-center justify-center rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-slate-800 ring-1 ring-slate-200 dark:ring-slate-700 ring-offset-1 ring-offset-white dark:ring-offset-slate-900">
                                            <FaPhone className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                                        </div>
                                        <p className="text-balance text-slate-700 dark:text-slate-300">
                                            <a 
                                                href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}
                                                className="underline-offset-4 hover:underline"
                                            >
                                                {CONTACT.phone}
                                            </a>
                                        </p>
                                    </div>
                                )}

                                {/* Email */}
                                <div className="flex items-center gap-4 font-mono text-base">
                                    <div className="flex size-6 shrink-0 items-center justify-center rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-slate-800 ring-1 ring-slate-200 dark:ring-slate-700 ring-offset-1 ring-offset-white dark:ring-offset-slate-900">
                                        <FaEnvelope className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                                    </div>
                                    <p className="text-balance text-slate-700 dark:text-slate-300">
                                                <a 
                                                    href={`mailto:${CONTACT.email}`}
                                            className="underline-offset-4 hover:underline"
                                                >
                                                    {CONTACT.email}
                                                </a>
                                    </p>
                                </div>

                                {/* Website */}
                                {CONTACT.website && (
                                    <div className="flex items-center gap-4 font-mono text-base">
                                        <div className="flex size-6 shrink-0 items-center justify-center rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-slate-800 ring-1 ring-slate-200 dark:ring-slate-700 ring-offset-1 ring-offset-white dark:ring-offset-slate-900">
                                            <FaGlobe className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                                            </div>
                                        <p className="text-balance text-slate-700 dark:text-slate-300">
                                            <a 
                                                href={`https://${CONTACT.website}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="underline-offset-4 hover:underline"
                                            >
                                                {CONTACT.website}
                                            </a>
                                        </p>
                                            </div>
                                )}

                                {/* Pronouns */}
                                {CONTACT.pronouns && (
                                    <div className="flex items-center gap-4 font-mono text-base">
                                        <div className="flex size-6 shrink-0 items-center justify-center rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-slate-800 ring-1 ring-slate-200 dark:ring-slate-700 ring-offset-1 ring-offset-white dark:ring-offset-slate-900">
                                            <FaMars className="w-4 h-4 text-slate-600 dark:text-slate-400" />
                                        </div>
                                        <p className="text-balance text-slate-700 dark:text-slate-300" aria-label={`Pronouns: ${CONTACT.pronouns}`}>
                                            {CONTACT.pronouns}
                                        </p>
                                    </div>
                                )}
                            </div>
                                            </div>
                                        </div>

                    {/* Separator */}
                    <div className="relative flex h-8 w-full border-x border-[#7C9A9A]/30">
                        <div 
                            className="absolute -left-[100vw] -z-1 h-8 w-[200vw] opacity-56 dark:opacity-40"
                            style={{
                                backgroundImage: 'repeating-linear-gradient(315deg, rgb(226 232 240) 0, rgb(226 232 240) 1px, transparent 0, transparent 50%)',
                                backgroundSize: '10px 10px'
                            }}
                        ></div>
                        <div 
                            className="absolute -left-[100vw] -z-1 h-8 w-[200vw] opacity-0 dark:opacity-40 hidden dark:block"
                            style={{
                                backgroundImage: 'repeating-linear-gradient(315deg, rgb(51 65 85) 0, rgb(51 65 85) 1px, transparent 0, transparent 50%)',
                                backgroundSize: '10px 10px'
                            }}
                        ></div>
                    </div>

                    {/* Social Links Section */}
                    {SOCIAL_LINKS && SOCIAL_LINKS.length > 0 && (
                        <div className="corporate-card screen-line-before screen-line-after border-x border-[#7C9A9A]/30">
                            <div className="relative">
                                <div className="pointer-events-none absolute inset-0 -z-1 grid grid-cols-1 gap-4 max-sm:hidden sm:grid-cols-2">
                                    <div className="border-r border-[#7C9A9A]/30"></div>
                                    <div className="border-l border-[#7C9A9A]/30"></div>
                                </div>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    {SOCIAL_LINKS.map((link, index) => (
                                        <a
                                            key={index}
                                            href={link.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group/link flex cursor-pointer items-center gap-4 p-4 pr-2 transition-[background-color] ease-out hover:bg-slate-50 dark:hover:bg-slate-800"
                                        >
                                            <div className="relative size-12 shrink-0 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                                                {getSocialIcon(link.icon)}
                                            </div>

                                            <div className="flex-1">
                                                <h3 className="flex items-center font-medium underline-offset-4 group-hover/link:underline text-slate-900 dark:text-slate-100">
                                                    {link.title}
                                                </h3>
                                                {link.description && (
                                                    <p className="text-sm text-slate-600 dark:text-slate-400">{link.description}</p>
                                                )}
                                    </div>
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Separator */}
                    <div className="relative flex h-8 w-full border-x border-[#7C9A9A]/30">
                        <div 
                            className="absolute -left-[100vw] -z-1 h-8 w-[200vw] opacity-56 dark:opacity-40"
                            style={{
                                backgroundImage: 'repeating-linear-gradient(315deg, rgb(226 232 240) 0, rgb(226 232 240) 1px, transparent 0, transparent 50%)',
                                backgroundSize: '10px 10px'
                            }}
                        ></div>
                        <div 
                            className="absolute -left-[100vw] -z-1 h-8 w-[200vw] opacity-0 dark:opacity-40 hidden dark:block"
                            style={{
                                backgroundImage: 'repeating-linear-gradient(315deg, rgb(51 65 85) 0, rgb(51 65 85) 1px, transparent 0, transparent 50%)',
                                backgroundSize: '10px 10px'
                            }}
                        ></div>
                    </div>

                    {/* About Text Section */}
                    <div className="corporate-card screen-line-before screen-line-after border-x border-[#7C9A9A]/30">
                        <div className="p-4">
                            <h2 className="corporate-subheading">About</h2>
                            <div className="type-body-sm space-y-3">
                                {sentences.map((sentence, index) => (
                                    <p key={index} className="text-balance leading-relaxed">
                                        {sentence.trim()}{index < sentences.length - 1 ? '.' : ''}
                                    </p>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* "Document ended" hatch band — sits below the closed box, no side rails */}
            <div className="about-frame-close" aria-hidden="true" />
        </section>
    );
};

export default About;