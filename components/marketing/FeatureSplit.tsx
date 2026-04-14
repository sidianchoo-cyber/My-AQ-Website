import { Check } from "lucide-react";
import Image from "next/image";

interface FeatureSplitProps {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  bullets: string[];
  image: { src: string; alt: string };
  reverse?: boolean;
  background?: "white" | "mist";
}

export default function FeatureSplit({
  id,
  eyebrow,
  title,
  body,
  bullets,
  image,
  reverse,
  background = "mist",
}: FeatureSplitProps) {
  return (
    <section
      id={id}
      className={`section ${background === "white" ? "bg-white" : ""}`}
    >
      <div
        className={`container-max grid items-center gap-12 lg:grid-cols-2 ${
          reverse ? "lg:[&>:first-child]:order-2" : ""
        }`}
      >
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            {body}
          </p>
          <ul className="mt-6 space-y-3">
            {bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-brand-secondary/15 text-brand-secondary">
                  <Check size={13} strokeWidth={3} />
                </span>
                <span className="text-sm text-slate-700">{bullet}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-brand-border bg-slate-100 shadow-card">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
