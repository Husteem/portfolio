import { Mail, Github, Twitter, Linkedin, Calendar } from "lucide-react";

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: "muhdnaimhussain@gmail.com",
    href: "mailto:muhdnaimhussain@gmail.com",
  },
  {
    icon: Twitter,
    label: "X (Twitter)",
    value: "@0xhusteem",
    href: "https://x.com/0xhusteem",
  },
  {
    icon: Calendar,
    label: "Book a Call",
    value: "Calendly",
    href: "#",
    onClick: (e: any) => {
      e.preventDefault();
      // @ts-ignore
      if (window.Calendly) {
        // @ts-ignore
        window.Calendly.initPopupWidget({ url: 'https://calendly.com/husteemah/30min' });
      }
    }
  },
  {
    icon: Github,
    label: "GitHub",
    value: "Husteem",
    href: "https://github.com/Husteem",
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "husteemah",
    href: "https://www.linkedin.com/in/husteemah",
  },
];

export function Contact() {
  return (
    <section id="contact" className="section-container">
      <span className="section-heading">Get In Touch</span>

      <div className="space-y-8">
        <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
          Open to collaboration, partnership, and development opportunities. 
          Whether you're looking for smart contract work, protocol research, 
          technical content, or ecosystem contributions, let's talk.
        </p>

        <div className="grid sm:grid-cols-2 gap-4">
          {contactLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              onClick={link.onClick}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group flex items-center gap-4 p-4 rounded-lg border border-border bg-card card-hover cursor-pointer"
            >
              <div className="p-2 rounded-md bg-secondary group-hover:bg-primary/10 transition-colors">
                <link.icon size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{link.label}</p>
                <p className="font-medium group-hover:text-primary transition-colors">
                  {link.value}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
