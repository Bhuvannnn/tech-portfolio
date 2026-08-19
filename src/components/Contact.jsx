import { CONTACT } from "../constants";
import { useForm, ValidationError } from "@formspree/react";
import { BlurFade } from "./BlurFade";

const fieldClass =
  "w-full bg-transparent border-0 border-b border-slate-300/80 py-2 text-base text-ink placeholder:text-ink-subtle/60 focus:outline-none focus:border-ink transition-colors";

const Contact = () => {
  const [state, handleSubmit] = useForm("manwwenq");

  return (
    <section id="contact" className="editorial-section">
      <div className="editorial-inner">
        <BlurFade direction="up" duration={0.7}>
          <h2 className="editorial-heading">Contact</h2>
        </BlurFade>

        <div className="editorial-body">
        {state.succeeded ? (
          <p className="type-body text-ink-muted">Thanks — I&apos;ll get back to you soon.</p>
        ) : (
          <>
            <p className="type-body text-ink-muted mb-1 leading-[1.6]">
              Open to roles and interesting problems.{" "}
              <a
                href={`mailto:${CONTACT.email}`}
                className="text-ink font-medium underline-offset-1 hover:underline"
              >
                {CONTACT.email}
              </a>
            </p>
            <p className="type-body-sm text-ink-subtle mb-6 leading-[1.6]">{CONTACT.address}</p>

            <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
              <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label htmlFor="name" className="sr-only">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    required
                    className={fieldClass}
                    placeholder="Name"
                  />
                  <ValidationError prefix="Name" field="name" errors={state.errors} />
                </div>
                <div>
                  <label htmlFor="email" className="sr-only">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    required
                    className={fieldClass}
                    placeholder="Email"
                  />
                  <ValidationError prefix="Email" field="email" errors={state.errors} />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="sr-only">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={2}
                  className={`${fieldClass} resize-none`}
                  placeholder="Message"
                />
                <ValidationError prefix="Message" field="message" errors={state.errors} />
              </div>

              <button
                type="submit"
                disabled={state.submitting}
                className="text-base font-medium text-ink underline-offset-1 hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {state.submitting ? "Sending…" : "Send message"}
              </button>
            </form>
          </>
        )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
