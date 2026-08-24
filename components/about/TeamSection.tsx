import Image from "next/image";
import Container from "@/components/ui/Container";
import ScrollReveal from "@/components/ui/ScrollReveal";
import milon from "@/public/images/milon.jpg"

const teamMembers = [
  {
    name: "Milon Ahmed",
    role: "Managing Director",
    image: milon,
    description:
      "Visionary leader with over 22 years of experience in the real estate industry, driving the company's strategic growth.",
  },
  {
    name: "Abdur Rahman",
    role: "Chief Operating Officer",
    image: "https://ui-avatars.com/api/?name=Abdur+Rahman&background=1E293B&color=fff&size=512",
    description:
      "Expert in operational efficiency and project management, ensuring timely delivery of all Milon Holdings projects.",
  },
  {
    name: "Sarah Ahmed",
    role: "Head of Marketing",
    image: "https://ui-avatars.com/api/?name=Sarah+Ahmed&background=1E293B&color=fff&size=512",
    description:
      "Strategic marketing professional dedicated to building brand value and maintaining strong investor relations.",
  },
  {
    name: "Kamrul Islam",
    role: "Lead Architect",
    image: "https://ui-avatars.com/api/?name=Kamrul+Islam&background=1E293B&color=fff&size=512",
    description:
      "Award-winning architect focused on sustainable and modern eco-friendly designs for our premium developments.",
  },
  {
    name: "Tariqul Hasan",
    role: "Investment Advisor",
    image: "https://ui-avatars.com/api/?name=Tariqul+Hasan&background=1E293B&color=fff&size=512",
    description:
      "Dedicated advisor helping clients find the best investment opportunities tailored to their financial goals.",
  },
  {
    name: "Nadia Islam",
    role: "Legal Counsel",
    image: "https://ui-avatars.com/api/?name=Nadia+Islam&background=1E293B&color=fff&size=512",
    description:
      "Ensures transparent and secure transactions by overseeing all project and ownership documentation.",
  },
];

export default function TeamSection() {
  return (
    <section className="section-padding bg-background">
      <Container>
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-xs font-body font-semibold tracking-[0.2em] uppercase text-secondary">
              LEADERSHIP
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mt-4 mb-6">
              Meet the Experts
            </h2>
            <div className="gold-accent-line mx-auto mt-2" />
            <p className="text-foreground-muted mt-6 text-lg">
              Our team brings together decades of experience in real estate development,
              investment management, and sustainable architecture.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <ScrollReveal key={member.name} delay={index * 100}>
              <div className="group bg-surface border border-border/50 hover:border-secondary/50 transition-colors duration-300 h-full flex flex-col">
                <div className="relative h-75 w-full overflow-hidden bg-primary-dark/5">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    unoptimized
                  />
                </div>
                <div className="p-6 sm:p-8 flex-1 flex flex-col">
                  <h3 className="font-heading text-xl font-semibold text-foreground mb-1">
                    {member.name}
                  </h3>
                  <p className="text-secondary font-medium text-sm mb-4 uppercase tracking-wider">
                    {member.role}
                  </p>
                  <p className="text-foreground-muted text-sm leading-relaxed">
                    {member.description}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
