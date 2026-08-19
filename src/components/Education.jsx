import { EDUCATION } from "../constants";
import { BlurFade } from "./BlurFade";

const Education = () => {
  return (
    <section id="education" className="editorial-section">
      <div className="editorial-inner">
        <BlurFade direction="up" duration={0.7}>
          <h2 className="editorial-heading">Education</h2>
        </BlurFade>

        <ul className="editorial-list">
          {EDUCATION.map((education, index) => (
            <li key={index} className="editorial-list-row sm:flex-nowrap">
              <span className="editorial-list-title">
                {education.degree}
              </span>
              <span className="editorial-list-meta sm:flex-initial sm:whitespace-nowrap">
                {education.institution}
                <span className="text-ink-subtle"> · {education.year}</span>
                {education.gpa && (
                  <span className="text-ink-subtle"> · GPA {education.gpa}</span>
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Education;
