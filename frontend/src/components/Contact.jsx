import { useState } from "react";
import { Github, Linkedin, Twitter, ArrowUpRight, Check } from "lucide-react";
import { toast, Toaster } from "@/components/ui/sonner";

const SOCIALS = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    Icon: Linkedin,
    testid: "contact-social-linkedin",
  },
  {
    label: "GitHub",
    href: "https://github.com/Antony-JM",
    Icon: Github,
    testid: "contact-social-github",
  },
  {
    label: "X (Twitter)",
    href: "https://x.com/Antony_Jomart",
    Icon: Twitter,
    testid: "contact-social-twitter",
  },
];

const FIELD_BASE =
  "w-full bg-transparent border-b border-white/10 focus:border-[#00E5FF] outline-none py-3 px-0 text-white font-sans text-base placeholder:text-[#5F5F66] transition-colors duration-300";

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const onChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in every field before sending.");
      return;
    }
    setSubmitting(true);
    // Simulate async send
    setTimeout(() => {
      setSubmitting(false);
      setSent(true);
      toast.success("Message sent — I'll reply within 24h.");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setSent(false), 2400);
    }, 700);
  };

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="relative w-full bg-[#030303] py-20 md:py-32 overflow-hidden scroll-mt-24"
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] md:w-[40vw] md:h-[40vw] bg-[#00E5FF] rounded-full blur-[200px] opacity-[0.08] pointer-events-none"
      />

      <Toaster position="bottom-right" theme="dark" />

      <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-12 flex flex-col items-center text-center">
        {/* Section label */}
        <div className="flex items-center gap-3 mb-10">
          <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-[#00E5FF]">
            04 /
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-[#8A8A93]">
            Contact
          </span>
        </div>

        {/* Heading */}
        <h2
          data-testid="contact-heading"
          className="font-sans font-black tracking-[-0.03em] leading-[1.02] text-white text-4xl sm:text-5xl md:text-6xl mb-6"
        >
          Let&apos;s build
          <br />
          something <span className="text-[#00E5FF]">useful.</span>
        </h2>

        <p
          data-testid="contact-subtitle"
          className="font-sans text-base md:text-lg text-[#A8A8B0] leading-relaxed max-w-lg mb-14"
        >
          Got a data problem worth solving? Drop a note — quick brief is enough
          to get started.
        </p>

        {/* Form */}
        <form
          data-testid="contact-form"
          onSubmit={onSubmit}
          className="w-full flex flex-col gap-7 text-left"
        >
          <div>
            <label
              htmlFor="contact-name"
              className="block font-mono text-[10px] uppercase tracking-[0.28em] text-[#8A8A93] mb-2"
            >
              Name
            </label>
            <input
              id="contact-name"
              data-testid="contact-input-name"
              name="name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={onChange}
              placeholder="Jane Doe"
              className={FIELD_BASE}
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block font-mono text-[10px] uppercase tracking-[0.28em] text-[#8A8A93] mb-2"
            >
              Email
            </label>
            <input
              id="contact-email"
              data-testid="contact-input-email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={onChange}
              placeholder="jane@company.com"
              className={FIELD_BASE}
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block font-mono text-[10px] uppercase tracking-[0.28em] text-[#8A8A93] mb-2"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              data-testid="contact-input-message"
              name="message"
              rows={4}
              value={form.message}
              onChange={onChange}
              placeholder="Tell me about the dataset, the question, the deadline..."
              className={`${FIELD_BASE} resize-none`}
            />
          </div>

          {/* Submit */}
          <div className="pt-2 flex justify-center">
            <button
              type="submit"
              data-testid="contact-submit"
              disabled={submitting}
              className={`group relative inline-flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-[0.22em] px-9 py-4 rounded-full transition-all duration-300 overflow-hidden ${
                sent
                  ? "bg-white text-[#030303] border border-white"
                  : "bg-[#00E5FF] text-[#030303] hover:bg-white border border-[#00E5FF] hover:border-white shadow-[0_0_40px_-10px_#00E5FF]"
              } disabled:opacity-60 disabled:cursor-not-allowed`}
            >
              {sent ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Sent</span>
                </>
              ) : (
                <>
                  <span>{submitting ? "Sending..." : "Send message"}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </>
              )}
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/40 to-transparent pointer-events-none" />
            </button>
          </div>
        </form>

        {/* Divider */}
        <div className="w-full flex items-center gap-4 my-14">
          <span className="flex-1 h-px bg-white/5" />
          <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#5F5F66]">
            or find me here
          </span>
          <span className="flex-1 h-px bg-white/5" />
        </div>

        {/* Socials */}
        <ul
          data-testid="contact-socials"
          className="flex items-center gap-5"
        >
          {SOCIALS.map(({ label, href, Icon, testid }) => (
            <li key={label}>
              <a
                href={href}
                data-testid={testid}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="group inline-flex items-center justify-center w-12 h-12 rounded-full border border-white/10 hover:border-[#00E5FF] transition-colors duration-300"
              >
                <Icon className="w-5 h-5 text-[#8A8A93] group-hover:text-[#00E5FF] transition-colors duration-300" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Contact;
