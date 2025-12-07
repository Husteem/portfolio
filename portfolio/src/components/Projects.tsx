import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Smart Contract-Enabled Mobile App for Labor & Materials Payment",
    description:
      "End-to-end research and implementation of onchain settlement logic with milestone verification. Built to solve real-world friction in construction and service industries.",
    tags: ["Solana", "Smart Contracts", "Research", "Mobile dApp"],
    link: "https://drive.google.com/drive/folders/1ryLcgcnsRjnTfNWZyzo0avY663R15oNm?usp=sharing",
    github: "https://github.com/Husteem",
  },
  {
    title: "Validator Inclusion in Solana's Alpenglow Era",
    description:
      "Analysis of regional positioning for validators in Africa, examining decentralization trade-offs and participation pathways.",
    tags: ["Solana", "Research", "Decentralization", "Analytics"],
    link: "https://drive.google.com/drive/folders/1ryLcgcnsRjnTfNWZyzo0avY663R15oNm?usp=sharing",
  },
  {
    title: "Top 10 Azel Developer (ICP US & Canada Hub)",
    description:
      "Canister development and smart contract experiments on Internet Computer. Contributed to developer challenges and integration tasks.",
    tags: ["ICP", "Smart Contracts", "Hackathons"],
    github: "https://github.com/Husteem",
  },
  {
    title: "Blockchain For Youth Education Event",
    description:
      "Organized and hosted a major blockchain education event at ABU Zaria, introducing 500+ students to Web3 technology and onchain systems.",
    tags: ["Community", "Education", "Events"],
    link: "https://drive.google.com/drive/folders/1BgZbJryrfaCuud39eHtUqypUlfKgo8cF",
  },
  {
    title: "Ethereum Hub Zaria",
    description:
      "Built resources and community infrastructure for Ethereum developers in the Kaduna/Zaria region.",
    tags: ["Ethereum", "Community", "Education"],
    github: "https://github.com/Husteem/ethereum-hub-zaria",
  },
];

export function Projects() {
  return (
    <section id="projects" className="section-container">
      <span className="section-heading">Projects</span>

      <div className="grid gap-6">
        {projects.map((project, index) => (
          <article
            key={index}
            className="group p-6 rounded-lg border border-border bg-card card-hover"
          >
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div className="space-y-3 flex-1">
                <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-md hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
                    aria-label="View on GitHub"
                  >
                    <Github size={18} />
                  </a>
                )}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-md hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
                    aria-label="View project"
                  >
                    <ExternalLink size={18} />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
