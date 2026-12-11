import { RevealText } from "@/components/reveal-text";
import reveal from "@/components/scroll-reveal.module.css";
import { BentoCard, BentoGrid } from "@/components/ui/bento-grid";
import { FileTextIcon } from "@radix-ui/react-icons";
import { MapPin } from "lucide-react";
import { CollaborationBoxCard } from "../bento/CollaborationBoxCard";
import { DomainExpertiseCardBackground } from "../bento/DomainExpertiseCardBackground";
import LocationCard from "../bento/LocationCard";
import { BentoTechStackCard } from "../bento/TechStackCardBackground";
import { TrustCardBackground } from "../bento/TrustCardBackground";

export function Bento() {
  const features = [
    {
      variant: "trust",
      Icon: FileTextIcon,
      name: "Trust & Reliability",
      description: "On-time delivery, clear communication, and zero guesswork.",
      background: <TrustCardBackground />,
      className: "lg:col-start-1 lg:col-end-3 lg:row-start-1 lg:row-end-2"
    },
    {
      variant: "stack",
      background: <BentoTechStackCard />,
      className: "lg:col-start-3 lg:col-end-4 lg:row-start-1 lg:row-end-3"
    },
    {
      variant: "location",
      Icon: MapPin,
      name: "Remote",
      description: "Based in Pakistan, working worldwide.",
      background: <LocationCard />,
      className: "max-lg:min-h-80 lg:col-start-1 lg:col-end-2 lg:row-start-2 lg:row-end-4"
    },
    {
      variant: "delivery",
      background: <CollaborationBoxCard />,
      className: "lg:col-start-2 lg:col-end-3 lg:row-start-2 lg:row-end-3"
    },
    {
      variant: "domains",
      background: <DomainExpertiseCardBackground />,
      className: "lg:col-start-2 lg:col-end-4 lg:row-start-3 lg:row-end-4"
    }
  ];

  return (
    <section className="relative scroll-mt-24" id="capabilities">
      <div className="mb-8 max-w-3xl md:mb-12">
        <h2 data-scroll-reveal="" className="nd-heading-l text-foreground">
          <RevealText text="Engineering capabilities" />{" "}
          <span className="font-light"><RevealText text="built on execution." /></span>
        </h2>
        <p className="mt-4 text-base text-foreground-muted leading-relaxed font-sans max-w-xl">
          A focused overview of core capabilities spanning AI systems
          integration, scalable SaaS product architectures, and DevOps.
        </p>
      </div>
      <BentoGrid data-reveal-grid="">
        {features.map(({ variant, ...feature }) => (
          <BentoCard
            key={variant}
            {...feature}
            className={`${feature.className} liquid-panel ${reveal.card}`}
            data-capability={variant}
            data-scroll-reveal="card"
          />
        ))}
      </BentoGrid>
    </section>
  );
}
