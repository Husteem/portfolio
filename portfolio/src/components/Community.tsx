import { Users, Mic, Hash } from "lucide-react";

import eventBlockchainYouth from "@/assets/event-blockchain-youth.jpg";
import eventWorkshop from "@/assets/event-workshop.jpg";
import eventXion from "@/assets/event-xion.jpg";
import eventBitcoinSummit from "@/assets/event-bitcoin-summit.jpg";
import eventBlockbag from "@/assets/event-blockbag.jpg";
import eventLecture from "@/assets/event-lecture.jpg";
import eventSpeaking from "@/assets/event-speaking.jpg";
import eventCoinex from "@/assets/event-coinex.jpg";
import eventBingx from "@/assets/event-bingx.jpg";
import eventWeb3Northcon from "@/assets/event-web3-northcon.jpg";

const stats = [
  { icon: Users, value: "1,000+", label: "Event Participants" },
  { icon: Mic, value: "25+", label: "Speaking Events" },
  { icon: Hash, value: "10,000+", label: "Community Members" },
];

const eventImages = [
  { src: eventBlockchainYouth, alt: "Blockchain For Youth at ABU Zaria" },
  { src: eventWorkshop, alt: "Developer Workshop Session" },
  { src: eventXion, alt: "XION Dev Tour Zaria Edition" },
  { src: eventBitcoinSummit, alt: "Bitcoin Summit Kaduna" },
  { src: eventBlockbag, alt: "BlockBAG Workshop" },
  { src: eventLecture, alt: "ICP ABU Decahack" },
  { src: eventSpeaking, alt: "For Traders Summit" },
  { src: eventCoinex, alt: "Bitcoin Pizza Day - CoinEx" },
  { src: eventBingx, alt: "BingX African Traders Meetup" },
  { src: eventWeb3Northcon, alt: "Web3 NorthCon Event" },
];

export function Community() {
  return (
    <section id="community" className="section-container">
      <span className="section-heading">Community & Events</span>

      <div className="space-y-10">
        <p className="text-lg text-muted-foreground leading-relaxed">
          I've built and contributed to Web3 communities across Nigeria, organizing events, 
          hosting workshops, and speaking at conferences. My focus is on grassroots adoption 
          and developer enablement.
        </p>

        {/* Highlights */}
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-foreground">
            <span className="text-primary font-mono">01</span>
            <span className="font-medium">Founder: Zaria Blockchain Community (ZBC)</span>
          </div>
          <div className="flex items-center gap-3 text-foreground">
            <span className="text-primary font-mono">02</span>
            <span className="font-medium">Event Organizer: Blockchain For Youth at ABU Zaria</span>
          </div>
          <div className="flex items-center gap-3 text-foreground">
            <span className="text-primary font-mono">03</span>
            <span className="font-medium">Active Lead in 10+ channels with 10,000+ active members</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-4 rounded-lg bg-card border border-border">
              <stat.icon size={20} className="mx-auto mb-2 text-primary" />
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Image Gallery */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {eventImages.map((image, index) => (
            <div
              key={index}
              className="aspect-video rounded-lg overflow-hidden border border-border group relative"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                <span className="text-sm font-medium text-foreground">{image.alt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
