import { motion } from "motion/react";
import { Mail, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Reveal from "../components/Reveal";

function Contact() {
  return (
    <section
      id="contact"
      className="container scroll-mt-20 py-16 sm:py-20 md:py-28"
    >
      {/* Section heading */}
      <Reveal direction="left">
        <div className="mb-8 sm:mb-10 md:mb-12">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-indigo-500 sm:text-sm">
            Contact
          </p>

          <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            Let's work <span className="text-indigo-500">together.</span>
          </h2>

          <p
            className="mt-4 max-w-xl text-sm leading-7 sm:text-base"
            style={{ color: "var(--muted)" }}
          >
            I'm open to frontend development opportunities and freelance
            projects. If you have an idea or opportunity, feel free to reach
            out.
          </p>
        </div>
      </Reveal>

      {/* Contact content */}
      <div className="grid min-w-0 gap-5 sm:gap-6 lg:grid-cols-2 lg:gap-8">
        {/* Contact form */}
        <Reveal direction="up">
          <form
            action="https://formsubmit.co/0935b1281520dbb224b17952a41d00e7"
            method="POST"
            className="min-w-0 space-y-4 rounded-2xl border border-(--border) p-4 transition-all duration-300 hover:border-indigo-500/30 sm:space-y-5 sm:p-6 md:p-8"
            style={{
              backgroundColor: "var(--surface)",
            }}
          >
            <input
              type="hidden"
              name="_subject"
              value="New Portfolio Contact Message"
            />

            <input type="hidden" name="_template" value="table" />

            {/* Name */}
            <div>
              <label
                htmlFor="contact-name"
                className="mb-2 block text-sm font-medium"
              >
                Your Name
              </label>

              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Enter your name"
                autoComplete="name"
                required
                className="min-h-11 w-full rounded-lg border border-(--border) px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 sm:text-base"
                style={{
                  backgroundColor: "var(--background)",
                  color: "var(--foreground)",
                }}
              />
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="contact-email"
                className="mb-2 block text-sm font-medium"
              >
                Your Email
              </label>

              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="Enter your email address"
                autoComplete="email"
                required
                className="min-h-11 w-full rounded-lg border border-(--border) px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 sm:text-base"
                style={{
                  backgroundColor: "var(--background)",
                  color: "var(--foreground)",
                }}
              />
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block text-sm font-medium"
              >
                Message
              </label>

              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Write your message..."
                required
                className="min-h-32 w-full resize-y rounded-lg border border-(--border) px-4 py-3 text-sm leading-6 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 sm:text-base"
                style={{
                  backgroundColor: "var(--background)",
                  color: "var(--foreground)",
                }}
              />
            </div>

            {/* Submit button */}
            <button
              type="submit"
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 sm:text-base"
            >
              <Mail size={18} />
              Send Message
            </button>
          </form>
        </Reveal>

        {/* Social links */}
        <div className="flex min-w-0 flex-col gap-3 sm:gap-4">
          {/* GitHub */}
          <Reveal direction="right" delay={0.1}>
            <motion.a
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              href="https://github.com/its-krishnendu-dev"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-w-0 items-center justify-between gap-3 rounded-2xl border border-(--border) p-4 transition-all duration-300 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/10 sm:p-6"
              style={{
                backgroundColor: "var(--surface)",
              }}
            >
              <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                <FaGithub
                  size={24}
                  className="shrink-0 transition-colors duration-300 group-hover:text-indigo-500"
                />

                <div className="min-w-0">
                  <h3 className="font-medium transition-colors duration-300 group-hover:text-indigo-500">
                    GitHub
                  </h3>

                  <p
                    className="mt-1 text-xs sm:text-sm"
                    style={{ color: "var(--muted)" }}
                  >
                    Explore my projects
                  </p>
                </div>
              </div>

              <ArrowUpRight
                size={20}
                className="shrink-0 text-indigo-500 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </motion.a>
          </Reveal>

          {/* LinkedIn */}
          <Reveal direction="right" delay={0.2}>
            <motion.a
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2 }}
              href="https://www.linkedin.com/in/krishnendu-guria-8aa9ab33a/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-w-0 items-center justify-between gap-3 rounded-2xl border border-(--border) p-4 transition-all duration-300 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/10 sm:p-6"
              style={{
                backgroundColor: "var(--surface)",
              }}
            >
              <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                <FaLinkedin
                  size={24}
                  className="shrink-0 transition-colors duration-300 group-hover:text-indigo-500"
                />

                <div className="min-w-0">
                  <h3 className="font-medium transition-colors duration-300 group-hover:text-indigo-500">
                    LinkedIn
                  </h3>

                  <p
                    className="mt-1 text-xs sm:text-sm"
                    style={{ color: "var(--muted)" }}
                  >
                    Connect with me
                  </p>
                </div>
              </div>

              <ArrowUpRight
                size={20}
                className="shrink-0 text-indigo-500 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </motion.a>
          </Reveal>

          {/* Contact message */}
          <Reveal direction="up" delay={0.3}>
            <div
              className="mt-1 rounded-2xl border border-(--border) p-4 transition-all duration-300 hover:border-indigo-500/40 sm:mt-auto sm:p-6"
              style={{
                backgroundColor: "var(--surface)",
              }}
            >
              <p
                className="text-sm leading-6 sm:leading-7"
                style={{ color: "var(--muted)" }}
              >
                Have a project in mind or looking for a frontend developer? I'd
                be happy to hear from you.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default Contact;