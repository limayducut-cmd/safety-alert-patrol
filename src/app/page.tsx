import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Card from "@/components/Card";
import NonprofitIntegrity from "@/components/NonprofitIntegrity";
import WhyChooseSAP from "@/components/WhyChooseSAP";
import TrustedPartners from "@/components/TrustedPartners";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans">
      <Nav />
      <main className="flex-1 w-full bg-white">
        <div className="bg-white py-28 px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col items-center gap-20">
            <div className="flex flex-col items-center gap-8 max-w-[768px] w-full text-center">
              <h1 className="font-serif text-[84px] font-bold leading-[1.1] tracking-[0.84px] text-[#0d0b00]">
                Protecting communities, honoring service
              </h1>
              <p className="font-sans text-[20px] leading-[1.6] text-[#0d0b00]">
                Safety Alert Patrol connects veterans and retired law
                enforcement with schools and churches to provide reliable,
                community-focused security services. We make safety attainable
                for the organizations that serve our communities.
              </p>
              <div className="flex gap-4 items-start mt-8">
                <Link
                  href="/volunteer"
                  className="bg-[#003366] border border-[#003366] text-white px-6 py-2.5 text-lg font-medium hover:bg-opacity-90 transition-colors"
                >
                  Volunteer Now
                </Link>
                <Link
                  href="/services"
                  className="border border-[rgba(13,11,0,0.15)] text-[#0d0b00] px-6 py-2.5 text-lg font-medium hover:bg-[#f0f0f0] transition-colors"
                >
                  Request Patrol
                </Link>
              </div>
            </div>
            <div className="w-full aspect-[1280/720] relative rounded-[40px] overflow-hidden">
              <Image
                src="/936bbebb3f008e15e2c8311a6de9b19eaab1d475.jpg"
                alt="Safety Alert Patrol in action"
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                style={{ objectFit: "cover", objectPosition: "center" }}
                className="pointer-events-none"
              />
            </div>
          </div>
        </div>
        <WhyChooseSAP />
        <section className="bg-white py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-12 sm:gap-16 md:gap-20 items-center">
            <div className="flex flex-col gap-4 items-center max-w-[768px] text-center">
              <p className="font-sans text-base font-semibold text-[#0d0b00]">
                Values
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.2] tracking-[0.6px] text-[#0d0b00]">
                What we stand for
              </h2>
              <p className="font-sans text-lg sm:text-xl leading-[1.6] text-[#0d0b00]">
                Built on veteran experience and community need
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 w-full">
              <Card
                title="Service with discipline and purpose"
                description="Veterans leading from the front"
                action="Learn"
                iconName="military_tech"
                variant="icon"
                iconColor="#003366"
              />
              <Card
                title="Visible security people can trust"
                description="Presence that matters where it counts"
                action="Learn"
                iconName="visibility"
                variant="icon"
                iconColor="#003366"
              />
              <Card
                title="Straight talk, clear accounting"
                description="Operations run with complete honesty"
                action="Learn"
                iconName="account_balance"
                variant="icon"
                iconColor="#003366"
              />
              <Card
                title="Families and institutions come first"
                description="Strengthening places where people belong"
                action="Learn"
                iconName="family_restroom"
                variant="icon"
                iconColor="#003366"
              />
            </div>
          </div>
        </section>
        <NonprofitIntegrity />
        <section className="bg-white py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-12 sm:gap-16 md:gap-20 items-center">
            <div className="flex flex-col gap-4 items-center max-w-[768px] text-center">
              <p className="font-sans text-base font-semibold text-[#0d0b00]">
                Path
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[60px] font-bold leading-[1.2] tracking-[0.6px] text-[#0d0b00]">
                Three moves to safety
              </h2>
              <p className="font-sans text-lg sm:text-xl md:text-[20px] leading-[1.6] text-[#0d0b00]">
                No complicated forms. No waiting. Just direct action.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 w-full">
              <Card
                tagline="First"
                title="Find what fits your needs"
                description="Browse volunteer slots or patrol availability"
                action="Explore"
                imgCard="/0f01b728a33602fb3f653d28a0b6eaed65da9a28.jpg"
                variant="image"
              />
              <Card
                tagline="Second"
                title="Reach out and talk it through"
                description="Our team answers questions and handles details"
                action="Connect"
                imgCard="/28404f18135e3633c9dbc5645d1d48f4c1a17fac.jpg"
                variant="image"
              />
              <Card
                tagline="Third"
                title="Step into your role and serve"
                description="Patrol begins, community strengthens, mission moves forward"
                action="Begin"
                imgCard="/dac7f50a327c8102a5acf41e362e8f3bb001a854.jpg"
                variant="image"
              />
            </div>
          </div>
        </section>
        <section className="bg-white py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-12 sm:gap-16 md:gap-20 items-center">
            <div className="flex flex-col gap-8 items-center max-w-[768px] text-center">
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[60px] font-bold leading-[1.2] tracking-[0.6px] text-[#0d0b00]">
                Ready to act now
              </h2>
              <p className="font-sans text-lg sm:text-xl md:text-[20px] leading-[1.6] text-[#0d0b00]">
                Safety starts with people who care. Take your next step with
                SAP.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-start">
                <Link
                  href="/volunteer"
                  className="w-full sm:w-auto bg-[#003366] border border-[#003366] text-white px-6 py-2.5 text-base sm:text-lg font-medium hover:bg-[#002244] transition-colors text-center"
                >
                  Volunteer
                </Link>
                <Link
                  href="/services"
                  className="w-full sm:w-auto border border-[rgba(13,11,0,0.15)] text-[#0d0b00] px-6 py-2.5 text-base sm:text-lg font-medium hover:bg-[#f0f0f0] transition-colors text-center"
                >
                  Request patrol
                </Link>
              </div>
            </div>
            <div className="w-full aspect-[1280/738] relative rounded-[40px] overflow-hidden">
              <Image
                src="https://www.figma.com/api/mcp/asset/193739d2-f942-4092-aa15-9eec538286a1"
                alt="Safety Alert Patrol in action"
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                style={{ objectFit: "cover" }}
                className="pointer-events-none"
              />
            </div>
          </div>
        </section>
        <TrustedPartners />
        <Footer />
      </main>
    </div>
  );
}
