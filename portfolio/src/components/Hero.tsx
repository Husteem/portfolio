import { Github, Twitter, Linkedin, FileText, ArrowDown } from "lucide-react";
import profileImage from "@/assets/profile.jpeg";
import { motion } from "framer-motion";

const socialLinks = [
  { icon: Github, href: "https://github.com/Husteem", label: "GitHub" },
  { icon: Twitter, href: "https://x.com/0xhusteem", label: "X (Twitter)" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/husteemah", label: "LinkedIn" },
  { icon: FileText, href: "https://drive.google.com/drive/folders/1BgZbJryrfaCuud39eHtUqypUlfKgo8cF", label: "Portfolio" },
];

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 pt-20">
      <div className="max-w-3xl mx-auto text-center">
        {/* Profile Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="relative inline-block">
            <img
              src={profileImage}
              alt="Naim Hussain"
              className="w-36 h-36 md:w-44 md:h-44 rounded-full object-cover object-top border-2 border-border"
            />
            <div className="absolute inset-0 rounded-full ring-2 ring-primary/20 ring-offset-4 ring-offset-background"></div>
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-4xl md:text-6xl font-bold tracking-tight mb-6"
        >
          NAIM HUSSAIN
        </motion.h1>

        {/* Bio */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-2xl mx-auto"
        >
          I build across blockchain and decentralized systems, spanning smart contracts, 
          protocol research, and ecosystem development.
          I focus on projects that drive adoption and give contributors ownership.
        </motion.p>

        {/* CTAs */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-16"
        >
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
              aria-label={link.label}
            >
              <link.icon size={18} />
              <span>{link.label}</span>
            </a>
          ))}
          <a href="#contact" className="btn-primary">
            Contact
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.a 
          href="#about" 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="inline-flex flex-col items-center text-muted-foreground hover:text-primary transition-colors"
        >
          <span className="text-xs font-mono mb-2">scroll</span>
          <ArrowDown size={20} className="animate-bounce" />
        </motion.a>
      </div>
    </section>
  );
}
