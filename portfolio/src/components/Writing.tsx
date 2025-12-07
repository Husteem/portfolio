import { Award, ExternalLink } from "lucide-react";

const highlights = [
  { title: "SAFU 2024 Top Creator Winner", type: "award" },
  { title: "Top Creator for Kamino Finance", type: "award" },
  { title: "SuperteamDAO Contributor", type: "role" },
];

const contentLinks = [
  { label: "X Threads & Highlights", href: "https://x.com/0xhusteem/highlights" },
  { label: "Technical Articles", href: "https://x.com/0xhusteem/articles" },
  { label: "Substack", href: "https://open.substack.com/pub/husteemah" },
];

export function Writing() {
  return (
    <section id="writing" className="section-container">
      <span className="section-heading">Writing</span>

      <div className="space-y-8">
        <p className="text-lg text-muted-foreground leading-relaxed">
          I write technical threads and articles that break down blockchain mechanisms, 
          protocol analysis, and ecosystem insights. My content has been recognized 
          across multiple platforms and communities.
        </p>

        {/* Highlights */}
        <div className="flex flex-wrap gap-4">
          {highlights.map((highlight, index) => (
            <div
              key={index}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border"
            >
              <Award size={16} className="text-primary" />
              <span className="text-sm font-medium">{highlight.title}</span>
            </div>
          ))}
        </div>

        {/* Content Links */}
        <div className="grid sm:grid-cols-3 gap-4">
          {contentLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-4 rounded-lg border border-border bg-card card-hover"
            >
              <span className="text-sm font-medium group-hover:text-primary transition-colors">
                {link.label}
              </span>
              <ExternalLink size={16} className="text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
