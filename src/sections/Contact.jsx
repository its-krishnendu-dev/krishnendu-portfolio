import { Mail, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="container py-20 md:py-28">
      {/* Section heading */}
      <div className="mb-12">
        <p
          className="mb-3 text-sm font-medium uppercase tracking-[0.2em]"
          style={{ color: "var(--muted)" }}
        >
          Contact
        </p>

        <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
          Let's work together
        </h2>

        <p
          className="mt-4 max-w-xl leading-7"
          style={{ color: "var(--muted)" }}
        >
          I'm open to frontend development opportunities and freelance projects.
          If you have an idea or opportunity, feel free to reach out.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Contact form */}
        <form
          action="https://formsubmit.co/krishnenduguria2206@gmail.com"
          method="POST"
          className="space-y-5 rounded-2xl border p-6 md:p-8"
          style={{
            borderColor: "var(--border)",
            backgroundColor: "var(--surface)",
          }}
        >
          <input
            type="hidden"
            name="_subject"
            value="New Portfolio Contact Message"
          />

          <input type="hidden" name="_template" value="table" />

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
              required
              className="w-full rounded-lg border px-4 py-3 outline-none transition focus:border-neutral-500"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--background)",
                color: "var(--foreground)",
              }}
            />
          </div>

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
              placeholder="you@example.com"
              required
              className="w-full rounded-lg border px-4 py-3 outline-none transition focus:border-neutral-500"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--background)",
                color: "var(--foreground)",
              }}
            />
          </div>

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
              rows="5"
              placeholder="Write your message..."
              required
              className="w-full resize-y rounded-lg border px-4 py-3 outline-none transition focus:border-neutral-500"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--background)",
                color: "var(--foreground)",
              }}
            />
          </div>

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-neutral-900 px-6 py-3 font-medium text-white transition hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-300"
          >
            <Mail size={18} />
            Send Message
          </button>
        </form>

        {/* Social links */}
        <div className="flex flex-col gap-4">
          <a
            href="https://github.com/its-krishnendu-dev"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between rounded-2xl border p-6 transition-colors hover:border-neutral-400"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
            }}
          >
            <div className="flex items-center gap-4">
              <FaGithub size={24} />

              <div>
                <h3 className="font-medium">GitHub</h3>
                <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>
                  Explore my projects
                </p>
              </div>
            </div>

            <ArrowUpRight
              size={20}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>

          <a
            href="YOUR_LINKEDIN_PROFILE_URL"
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between rounded-2xl border p-6 transition-colors hover:border-neutral-400"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
            }}
          >
            <div className="flex items-center gap-4">
              <FaLinkedin size={24} />

              <div>
                <h3 className="font-medium">LinkedIn</h3>
                <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>
                  Connect with me
                </p>
              </div>
            </div>

            <ArrowUpRight
              size={20}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>

          <div
            className="mt-auto rounded-2xl border p-6"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
            }}
          >
            <p className="text-sm leading-6" style={{ color: "var(--muted)" }}>
              Have a project in mind or looking for a frontend developer? I'd be
              happy to hear from you.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
