import { useState } from "react";
import { EDUCATION } from "../constants";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRightIcon } from "lucide-react";
import { BlurFade } from "./BlurFade";
import leetcodeLogo from "../assets/companies/leetcode.png";
import metaLogo from "../assets/companies/meta.png";
import uscSeal from "../assets/companies/usc-seal.png";

const ACTIVITY_ICONS = {
  leetcode: { src: leetcodeLogo, label: "LeetCode" },
  meta: { src: metaLogo, label: "Meta" },
  usc: { src: uscSeal, label: "USC" },
};

const ActivityIcon = ({ name }) => {
  const icon = ACTIVITY_ICONS[name];
  if (!icon) return null;

  return (
    <img
      src={icon.src}
      alt=""
      title={icon.label}
      className="h-[1.05em] w-[1.05em] object-contain shrink-0 translate-y-[0.05em]"
      aria-hidden="true"
    />
  );
};

const Education = () => {
  const [expandedIndexes, setExpandedIndexes] = useState([]);

  const toggleExpanded = (index) => {
    setExpandedIndexes((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    );
  };

  return (
    <section id="education" className="editorial-section">
      <div className="editorial-inner">
        <BlurFade direction="up" duration={0.7}>
          <h2 className="editorial-heading">Education</h2>
        </BlurFade>

        <ul className="editorial-list">
          {EDUCATION.map((education, index) => {
            const isExpanded = expandedIndexes.includes(index);

            return (
              <li key={index}>
                <button
                  type="button"
                  className="group/list-item inline-flex w-full editorial-list-row text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C9A9A]/40 rounded-sm"
                  onClick={() => toggleExpanded(index)}
                  aria-expanded={isExpanded}
                  aria-controls={`education-details-${index}`}
                >
                  <span className="inline-flex items-center gap-1.5 shrink-0">
                    <span className="editorial-list-title underline-offset-1 group-hover/list-item:underline">
                      {education.degree}
                    </span>
                    <ChevronRightIcon
                      className={`w-3.5 h-3.5 text-ink-subtle transition-transform duration-200 ${
                        isExpanded ? "rotate-90" : "rotate-0"
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="editorial-list-meta">
                    {education.institution}
                    <span className="text-ink-subtle"> · {education.year}</span>
                    {education.gpa && (
                      <span className="text-ink-subtle"> · {education.gpa}</span>
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      id={`education-details-${index}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-3 pb-1 pl-0 sm:pl-1">
                        {Array.isArray(education.activities) &&
                          education.activities.length > 0 && (
                            <ul className="list-none space-y-3 type-body-sm text-ink-muted leading-[1.6]">
                              {education.activities.map((activity) => (
                                <li
                                  key={activity.title}
                                  className="flex items-start gap-2"
                                >
                                  <span className="text-[#7C9A9A] mt-0.5 shrink-0">
                                    •
                                  </span>
                                  <span>
                                    <span className="inline-flex items-center gap-1.5 font-medium text-ink">
                                      {activity.title}
                                      <ActivityIcon name={activity.icon} />
                                    </span>
                                    {activity.detail ? (
                                      <>
                                        <br />
                                        {activity.detail}
                                      </>
                                    ) : null}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Education;
