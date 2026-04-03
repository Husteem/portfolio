export function About() {
  const focusAreas = [
    "Smart contract development and protocol research",
    "Ecosystem growth through developer education and community building",
    "Technical content that breaks down complex blockchain mechanisms",
    "LLM evaluation and AI systems analysis",
    "Onchain analytics and data-driven insights",
  ];

  return (
    <section id="about" className="section-container">
      <span className="section-heading">About</span>
      
      <div className="space-y-6">
        <p className="text-lg text-muted-foreground leading-relaxed">
          I'm a software engineer and blockchain researcher based in Kaduna, Nigeria. 
          My work spans multiple ecosystems, including Solana, ICP (Internet Computer), 
          Ethereum, and other L1/L2 chains. Currently, I am a Biz Developer at Bitunix Exchange.
        </p>

        <div className="space-y-4">
          <p className="text-foreground font-medium">I focus on:</p>
          <ul className="space-y-3">
            {focusAreas.map((area, index) => (
              <li key={index} className="flex items-start gap-3 text-muted-foreground">
                <span className="text-primary mt-1.5">—</span>
                <span>{area}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-lg text-muted-foreground leading-relaxed">
          I've contributed to DAOs, hackathons, and open-source projects across Web3, 
          with particular depth in the Solana ecosystem through Solana Turbine (a Solana 
          Foundation-supported research program). My work ranges from hands-on development 
          to strategic research and technical writing.
        </p>
      </div>
    </section>
  );
}
