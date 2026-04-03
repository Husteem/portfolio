import { GraduationCap, Award } from "lucide-react";

const education = [
  { title: "Bachelor's Degree", year: "2026 Graduate" },
  { title: "Software Engineering — ALX", year: "" },
  { title: "Solana Turbine Graduate — Q3 2026 Cohort", year: "" },
];

const certifications = [
  "Onchain Analytics Certification — Analytics Sages",
  "Top 10 Azel Developer — ICP US & Canada Hub",
  "Internet Computer TS Certification — ICP Canada",
  "Bitcoin Diploma — Mi Primer Bitcoin",
  "Mastering Web3 MOOC — University of Nicosia",
];

export function Education() {
  return (
    <section id="education" className="section-container">
      <span className="section-heading">Education & Certifications</span>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Education */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-6">
            <GraduationCap size={20} className="text-primary" />
            <h3 className="font-semibold">Education</h3>
          </div>
          <ul className="space-y-4">
            {education.map((item, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-primary mt-2"></span>
                <div>
                  <p className="text-foreground">{item.title}</p>
                  {item.year && (
                    <p className="text-sm text-muted-foreground">{item.year}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Certifications */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-6">
            <Award size={20} className="text-primary" />
            <h3 className="font-semibold">Certifications</h3>
          </div>
          <ul className="space-y-4">
            {certifications.map((cert, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-primary mt-2"></span>
                <p className="text-muted-foreground">{cert}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
