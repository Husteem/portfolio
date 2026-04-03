import { Code, Database, Brain, Globe } from "lucide-react";

const experienceCategories = [
  {
    icon: Globe,
    title: "Ecosystem Contributions",
    items: [
      "Biz Developer at Bitunix Exchange",
      "Graduate of Solana Turbine (Solana Foundation research program, Q3 2026)",
      "Member of Solana Collective and SuperteamDAO",
      "Top 10 Azel Developer (ICP US & Canada Hub)",
      "Contributor to ICP i-Code and World Hacker League",
      "Active in Avalanche, NEAR, Xion, and multi-chain hackathons",
      "HarknessDAO Artisan Track participant (research and peer review)",
    ],
  },
  {
    icon: Code,
    title: "Smart Contract Development & Research",
    items: [
      "Software Engineering graduate (ALX)",
      "Built smart contract-enabled mobile app for onsite labor and materials payment",
      "Research: Geographic decentralization and validator inclusion in Solana's Alpenglow era",
      "Developed onchain payment logic, milestone verification systems, and dApp workflows",
      "Experience in Solidity, JavaScript, TypeScript, React",
    ],
  },
  {
    icon: Database,
    title: "Onchain Analytics",
    items: [
      "Graduate of Analytics Sages (Onchain Analytics Program)",
      "Analyzed DeFi data flows, liquidity patterns, and user behavior",
      "Worked with dashboard tools and SQL-level reasoning for protocol insights",
    ],
  },
  {
    icon: Brain,
    title: "LLM Evaluation & AI Work",
    items: [
      "Google LLM Evaluator (Telus International, 2023-2024)",
      "Selected for a curated circle of top-performing raters",
      "Complex LLM Evaluator (Outlier AI, 2023-2024)",
      "Assessed multi-step reasoning, contextual accuracy, and edge-case handling",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="section-container">
      <span className="section-heading">Experience</span>
      
      <div className="grid gap-8">
        {experienceCategories.map((category, index) => (
          <div
            key={index}
            className="p-6 rounded-lg border border-border bg-card card-hover"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-md bg-secondary">
                <category.icon size={20} className="text-primary" />
              </div>
              <h3 className="text-lg font-semibold">{category.title}</h3>
            </div>
            <ul className="space-y-2">
              {category.items.map((item, itemIndex) => (
                <li key={itemIndex} className="flex items-start gap-3 text-muted-foreground text-sm">
                  <span className="text-primary/60 mt-1">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
