import { useState, useEffect } from "react";
import { PROJECTS } from "../constants";
import { motion, AnimatePresence } from "framer-motion";
import { FaExternalLinkAlt, FaGithub, FaNpm } from "react-icons/fa";
import { BlurFade } from "./BlurFade";

const formatNpmCount = (count) => {
  if (count >= 1_000_000) {
    return `${(count / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`;
  }
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  }
  return String(count);
};

const getProjectStat = (project, npmDownloads) => {
  if (project.stat) return project.stat;
  if (project.npm && npmDownloads[project.npm] != null) {
    return `${formatNpmCount(npmDownloads[project.npm])} users`;
  }
  return null;
};

const Projects = () => {
  const [modalIndex, setModalIndex] = useState(null);
  const [npmDownloads, setNpmDownloads] = useState({});

  const handleOpenModal = (index) => setModalIndex(index);
  const handleCloseModal = () => setModalIndex(null);

  useEffect(() => {
    if (modalIndex !== null) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [modalIndex]);

  useEffect(() => {
    const packages = PROJECTS.flatMap((project) => (project.npm ? [project.npm] : []));
    if (packages.length === 0) return undefined;

    let cancelled = false;

    Promise.all(
      packages.map(async (pkg) => {
        const response = await fetch(
          `https://api.npmjs.org/downloads/point/last-year/${pkg}`
        );
        if (!response.ok) return [pkg, null];
        const data = await response.json();
        return [pkg, typeof data.downloads === "number" ? data.downloads : null];
      })
    )
      .then((entries) => {
        if (cancelled) return;
        setNpmDownloads(Object.fromEntries(entries));
      })
      .catch(() => {
        if (!cancelled) setNpmDownloads({});
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const activeProject = modalIndex !== null ? PROJECTS[modalIndex] : null;

  const renderDescription = (description) => {
    const lines = description.split("\n");
    const elements = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line) continue;

      if (
        line.includes("Key Technical Achievements:") ||
        line.includes("Key Technical Features:") ||
        line.includes("Key Features:") ||
        (line.endsWith(":") && line.length < 60)
      ) {
        elements.push(
          <h4 key={`header-${i}`} className="font-display text-base font-semibold text-ink mb-3 mt-5 first:mt-0">
            {line}
          </h4>
        );
      } else if (line.startsWith("-")) {
        elements.push(
          <div key={`bullet-${i}`} className="mb-2 flex items-start gap-2">
            <span className="text-[#7C9A9A] mt-0.5 flex-shrink-0">•</span>
            <span className="type-body-sm leading-relaxed">{line.substring(1).trim()}</span>
          </div>
        );
      } else {
        elements.push(
          <p key={`para-${i}`} className="type-body-sm mb-3 last:mb-0 leading-relaxed">
            {line}
          </p>
        );
      }
    }

    return elements;
  };

  return (
    <section id="projects" className="editorial-section">
      <div className="editorial-inner">
        <BlurFade direction="up" duration={0.7}>
          <h2 className="editorial-heading">Projects</h2>
        </BlurFade>

        <ul className="editorial-list">
          {PROJECTS.map((project, index) => (
            <li key={project.listTitle || project.title} className="flex">
              <button
                type="button"
                className="group/list-item inline-flex flex-1 editorial-list-row text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#7C9A9A]/40 rounded-sm"
                onClick={() => handleOpenModal(index)}
                aria-label={`View details for ${project.listTitle || project.title}`}
              >
                <span className="editorial-list-title sm:whitespace-nowrap underline-offset-1 group-hover/list-item:underline">
                  {project.listTitle || project.title}
                  {getProjectStat(project, npmDownloads) ? (
                    <span>
                      {" "}({getProjectStat(project, npmDownloads)})
                    </span>
                  ) : null}
                </span>
                <span className="editorial-list-meta">
                  {project.shortDescription}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {activeProject && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-white/60 p-2 sm:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseModal}
          >
            <motion.div
              className="bg-white/50 backdrop-blur-md rounded-xl shadow-lg border border-[#7C9A9A]/30 w-full max-w-3xl mx-2 sm:mx-4 p-5 sm:p-6 relative max-h-[90vh] overflow-y-auto"
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
            >
              <button
                type="button"
                className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full text-slate-600 hover:text-slate-900 hover:bg-white/60 text-xl transition-colors z-10"
                onClick={handleCloseModal}
                aria-label="Close"
              >
                ×
              </button>

              <div className="pr-8 mb-5">
                <h3 id="project-modal-title" className="type-section-title text-xl sm:text-2xl mb-2">
                  {activeProject.title}
                </h3>
                <p className="type-body text-ink-muted text-pretty">{activeProject.shortDescription}</p>
              </div>

              <div className="mb-5 sm:mb-6 text-slate-700">{renderDescription(activeProject.description)}</div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-[#7C9A9A]/20">
                {activeProject.github && (
                  <a
                    href={activeProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-[#5A7A7A] hover:text-ink border border-[#7C9A9A]/30 hover:border-[#7C9A9A]/50 transition-colors"
                  >
                    <FaGithub className="w-4 h-4" /> Source
                  </a>
                )}
                {activeProject.liveDemo && (
                  <a
                    href={activeProject.liveDemo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-[#5A7A7A] hover:text-ink border border-[#7C9A9A]/30 hover:border-[#7C9A9A]/50 transition-colors"
                  >
                    <FaExternalLinkAlt className="w-3.5 h-3.5" /> Live site
                  </a>
                )}
                {activeProject.npm && (
                  <a
                    href={`https://www.npmjs.com/package/${activeProject.npm}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-[#5A7A7A] hover:text-ink border border-[#7C9A9A]/30 hover:border-[#7C9A9A]/50 transition-colors"
                  >
                    <FaNpm className="w-4 h-4" /> npm
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
