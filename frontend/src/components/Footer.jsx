import { Github, Linkedin, Twitter } from "lucide-react";

const SOCIALS = [
  {
    label: "GitHub",
    href: "https://github.com/Antony-JM",
    Icon: Github,
    testid: "social-github",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    Icon: Linkedin,
    testid: "social-linkedin",
  },
  {
    label: "X (Twitter)",
    href: "https://x.com/Antony_Jomart",
    Icon: Twitter,
    testid: "social-twitter",
  },
];

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer
      data-testid="main-footer"
      className="w-full py-8 px-6 md:px-12 border-t border-white/5 flex flex-col-reverse md:flex-row justify-between items-center gap-6 bg-[#030303]"
    >
      <p
        data-testid="footer-copyright"
        className="font-mono text-xs uppercase tracking-[0.2em] text-[#8A8A93]"
      >
        © {year} AM — All rights reserved.
      </p>

      <ul className="flex items-center gap-7">
        {SOCIALS.map(({ label, href, Icon, testid }) => (
          <li key={label}>
            <a
              href={href}
              data-testid={testid}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="group inline-flex"
            >
              <Icon className="w-5 h-5 text-[#8A8A93] group-hover:text-[#00E5FF] transition-colors duration-300" />
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
};

export default Footer;
