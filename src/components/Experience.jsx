import { useState } from 'react';
import { EXPERIENCES, OPEN_SOURCE_PROJECTS } from "../constants";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRightIcon } from "lucide-react";
import { BlurFade } from "./BlurFade";

const Experience = () => {
  const [expandedEntries, setExpandedEntries] = useState([]);

  const toggleExpanded = (entryId) => {
    setExpandedEntries((prev) =>
      prev.includes(entryId)
        ? prev.filter((id) => id !== entryId)
        : [...prev, entryId]
    );
  };

  const renderEntries = (entries, group) => (
    <ul className="editorial-list">
      {entries.map((experience, index) => {
        const entryId = `${group}-${index}`;
      const isExpanded = expandedEntries.includes(entryId);

        return (
          <li key={entryId}>
            <button
              type="button"
              className="group/list-item inline-flex w-full editorial-list-row text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C9A9A]/40 rounded-sm"
              onClick={() => toggleExpanded(entryId)}
              aria-expanded={isExpanded}
              aria-controls={`${entryId}-details`}
            >
              <span className="inline-flex items-center gap-1.5 shrink-0">
                <span className="editorial-list-title underline-offset-1 group-hover/list-item:underline">
                  {experience.role}
                </span>
                <ChevronRightIcon
                  className={`w-3.5 h-3.5 text-ink-subtle transition-transform duration-200 ${
                    isExpanded ? 'rotate-90' : 'rotate-0'
                  }`}
                  aria-hidden="true"
                />
              </span>
              <span className="editorial-list-meta">
                {experience.company}
                {experience.year && (
                  <span className="text-ink-subtle"> · {experience.year}</span>
                )}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isExpanded && (
                <motion.div
                  id={`${entryId}-details`}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="pt-3 pb-1 pl-0 sm:pl-1">
                    {Array.isArray(experience.bullets) && experience.bullets.length > 0 ? (
                      <ul className="list-none space-y-2 type-body-sm text-ink-muted leading-[1.6]">
                        {experience.bullets.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-[#7C9A9A] mt-0.5 shrink-0">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : experience.description ? (
                      <p className="type-body-sm text-ink-muted leading-[1.6]">
                        {experience.description}
                      </p>
                    ) : null}

                    {experience.technologies?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {experience.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="inline-block rounded-full px-2.5 py-0.5 text-xs text-ink-subtle border border-[#7C9A9A]/25"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );

  return (
    <section id="experience" className="editorial-section">
      <div className="editorial-inner">
        <BlurFade direction="up" duration={0.7}>
          <h2 className="editorial-heading">Professional Experience</h2>
        </BlurFade>

        {renderEntries(EXPERIENCES, 'experience')}

        <section aria-labelledby="open-source-heading" className="mt-8">
          <h3 id="open-source-heading" className="mb-4 font-display text-lg font-semibold text-ink">
            Open Source
          </h3>
          {renderEntries(OPEN_SOURCE_PROJECTS, 'open-source')}
        </section>
      </div>
    </section>
  );
};

export default Experience;
