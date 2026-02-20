import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    q: "Is Orbitry clinically accurate?",
    a: "Orbitry uses validated sensors and calibration techniques designed for clinical-grade monitoring. For medical decisions, always consult a licensed physician.",
  },
  {
    q: "What can Orbitry track?",
    a: "Continuous heart rate, sleep patterns, activity, and optional advanced monitoring features depending on your model.",
  },
  {
    q: "How long does the battery last?",
    a: "Battery life varies by model and usage. Most users get multiple days per charge with continuous monitoring enabled.",
  },
  {
    q: "Does it work with iOS and Android?",
    a: "Yes. Orbitry syncs with both iOS and Android through the Orbitry companion app.",
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="py-18 sm:py-22 lg:py-26">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center" data-aos="fade-up">
          <p className="jetbrains-mono text-[11px] font-medium tracking-[0.22em] uppercase text-cyan">
            Common Questions
          </p>
          <h2 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            Everything you need to know
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Quick answers to the most common questions about Orbitry.
          </p>
        </div>

        <div className="mx-auto mt-10 max-w-3xl rounded-3xl border border-border/70 bg-card/80 backdrop-blur-sm shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
          <div className="px-6 py-2 sm:px-8 sm:py-4">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((item) => (
                <AccordionItem key={item.q} value={item.q} className="border-border/60">
                  <AccordionTrigger className="py-5 text-sm sm:text-[15px]">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}

