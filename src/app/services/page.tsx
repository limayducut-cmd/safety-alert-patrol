import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Card from "@/components/Card";
import Footer from "@/components/Footer";

export default function Services() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans">
      <Nav />
      <main className="flex-1 w-full bg-white">
        {/* Hero Section */}
        <div className="bg-white py-28 px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col items-center gap-20">
            <div className="flex flex-col items-center gap-8 max-w-[768px] w-full text-center">
              <h1 className="font-serif text-[84px] font-bold leading-[1.1] tracking-[0.84px] text-[#0d0b00]">
                Security solutions that work
              </h1>
              <p className="font-sans text-[20px] leading-[1.6] text-[#0d0b00]">
                From routine patrols to special event security, we provide
                comprehensive protection tailored to your organization's unique
                needs. Every service is delivered by experienced professionals
                who understand what it takes to keep communities safe.
              </p>
              <div className="flex gap-4 items-start mt-8">
                <Link
                  href="/contact"
                  className="bg-[#003366] border border-[#003366] text-white px-6 py-2.5 text-lg font-medium hover:bg-opacity-90 transition-colors"
                >
                  Request Services
                </Link>
                <Link
                  href="/about"
                  className="border border-[rgba(13,11,0,0.15)] text-[#0d0b00] px-6 py-2.5 text-lg font-medium hover:bg-[#f0f0f0] transition-colors"
                >
                  Learn More
                </Link>
              </div>
            </div>
            <div className="w-full aspect-[1280/720] relative rounded-[40px] overflow-hidden">
              <Image
                src="/dac7f50a327c8102a5acf41e362e8f3bb001a854.jpg"
                alt="Security services in action"
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                style={{ objectFit: "cover", objectPosition: "center" }}
                className="pointer-events-none"
              />
            </div>
          </div>
        </div>

        {/* Core Services Section */}
        <section className="bg-white py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-12 sm:gap-16 md:gap-20 items-center">
            <div className="flex flex-col gap-4 items-center max-w-[768px] text-center">
              <p className="font-sans text-base font-semibold text-[#0d0b00]">
                What We Offer
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.2] tracking-[0.6px] text-[#0d0b00]">
                Professional security services
              </h2>
              <p className="font-sans text-lg sm:text-xl leading-[1.6] text-[#0d0b00]">
                Comprehensive protection designed for schools, churches, and
                community organizations
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 w-full">
              <Card
                title="Regular patrols"
                description="Scheduled security presence during critical hours and events"
                action="Details"
                iconName="event_repeat"
                variant="icon"
                iconColor="#003366"
              />
              <Card
                title="Event security"
                description="Specialized coverage for gatherings, ceremonies, and special occasions"
                action="Details"
                iconName="event"
                variant="icon"
                iconColor="#003366"
              />
              <Card
                title="Access control"
                description="Managing entry points and monitoring visitor access"
                action="Details"
                iconName="door_front"
                variant="icon"
                iconColor="#003366"
              />
              <Card
                title="Emergency response"
                description="Trained professionals ready to handle urgent situations"
                action="Details"
                iconName="emergency"
                variant="icon"
                iconColor="#003366"
              />
            </div>
          </div>
        </section>

        {/* School Security Section */}
        <section className="bg-white py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row gap-12 md:gap-16 items-center">
            <div className="flex-1 flex flex-col gap-6">
              <p className="font-sans text-base font-semibold text-[#0d0b00]">
                Education Security
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.2] tracking-[0.6px] text-[#0d0b00]">
                Protecting learning environments
              </h2>
              <p className="font-sans text-lg leading-[1.6] text-[#0d0b00]">
                Schools deserve security professionals who understand the unique
                challenges of educational settings. Our patrol teams work
                seamlessly with administrators and staff to maintain a safe,
                welcoming environment where students can focus on learning.
              </p>
              <p className="font-sans text-lg leading-[1.6] text-[#0d0b00]">
                We provide coverage during arrival and dismissal times, lunch
                periods, after-school activities, and special events. Every team
                member undergoes comprehensive background screening and receives
                specialized training in school security protocols.
              </p>
              <div className="flex flex-col gap-3">
                <div className="flex items-start gap-3">
                  <div className="text-[#003366] mt-1">✓</div>
                  <p className="font-sans text-lg text-[#0d0b00]">
                    Morning and afternoon patrol during arrival and dismissal
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-[#003366] mt-1">✓</div>
                  <p className="font-sans text-lg text-[#0d0b00]">
                    Event security for games, performances, and ceremonies
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-[#003366] mt-1">✓</div>
                  <p className="font-sans text-lg text-[#0d0b00]">
                    Coordination with school staff and local law enforcement
                  </p>
                </div>
              </div>
            </div>
            <div className="flex-1 w-full aspect-[600/700] relative rounded-[32px] overflow-hidden">
              <Image
                src="/0f01b728a33602fb3f653d28a0b6eaed65da9a28.jpg"
                alt="School security services"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
                className="pointer-events-none"
              />
            </div>
          </div>
        </section>

        {/* Church Security Section */}
        <section className="bg-white py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row-reverse gap-12 md:gap-16 items-center">
            <div className="flex-1 flex flex-col gap-6">
              <p className="font-sans text-base font-semibold text-[#0d0b00]">
                House of Worship Security
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.2] tracking-[0.6px] text-[#0d0b00]">
                Safeguarding sacred spaces
              </h2>
              <p className="font-sans text-lg leading-[1.6] text-[#0d0b00]">
                Places of worship should be sanctuaries where congregations can
                gather in peace. Our security professionals provide discreet,
                respectful protection that allows worship to proceed without
                disruption while ensuring everyone's safety.
              </p>
              <p className="font-sans text-lg leading-[1.6] text-[#0d0b00]">
                From weekly services to holiday celebrations, weddings, and
                community events, we adapt our coverage to match your
                congregation's needs. Our teams understand the importance of
                maintaining the welcoming atmosphere that makes houses of worship
                special.
              </p>
              <div className="flex flex-col gap-3">
                <div className="flex items-start gap-3">
                  <div className="text-[#003366] mt-1">✓</div>
                  <p className="font-sans text-lg text-[#0d0b00]">
                    Unobtrusive presence during services and gatherings
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-[#003366] mt-1">✓</div>
                  <p className="font-sans text-lg text-[#0d0b00]">
                    Parking lot monitoring and building perimeter checks
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-[#003366] mt-1">✓</div>
                  <p className="font-sans text-lg text-[#0d0b00]">
                    Special event coverage for holidays and celebrations
                  </p>
                </div>
              </div>
            </div>
            <div className="flex-1 w-full aspect-[600/700] relative rounded-[32px] overflow-hidden">
              <Image
                src="/c0935a03015129ce5e7b197b3b40705e38567579.jpg"
                alt="Church security services"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
                className="pointer-events-none"
              />
            </div>
          </div>
        </section>

        {/* Service Features Section */}
        <section className="bg-white py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-12 sm:gap-16 md:gap-20 items-center">
            <div className="flex flex-col gap-4 items-center max-w-[768px] text-center">
              <p className="font-sans text-base font-semibold text-[#0d0b00]">
                Service Features
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[60px] font-bold leading-[1.2] tracking-[0.6px] text-[#0d0b00]">
                What sets us apart
              </h2>
              <p className="font-sans text-lg sm:text-xl md:text-[20px] leading-[1.6] text-[#0d0b00]">
                Professional capabilities backed by community commitment
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 w-full">
              <Card
                tagline="Expertise"
                title="Veteran-led teams"
                description="Every patrol includes professionals with military or law enforcement backgrounds"
                action="More"
                imgCard="/936bbebb3f008e15e2c8311a6de9b19eaab1d475.jpg"
                variant="image"
              />
              <Card
                tagline="Flexibility"
                title="Customized coverage"
                description="Security plans designed specifically for your organization's schedule and needs"
                action="More"
                imgCard="/28404f18135e3633c9dbc5645d1d48f4c1a17fac.jpg"
                variant="image"
              />
              <Card
                tagline="Affordability"
                title="Nonprofit pricing"
                description="Accessible rates that make professional security available to all organizations"
                action="More"
                imgCard="/dac7f50a327c8102a5acf41e362e8f3bb001a854.jpg"
                variant="image"
              />
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="bg-white py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-12 sm:gap-16 md:gap-20">
            <div className="flex flex-col gap-4 max-w-[768px]">
              <p className="font-sans text-base font-semibold text-[#0d0b00]">
                Process
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.2] tracking-[0.6px] text-[#0d0b00]">
                Getting started is simple
              </h2>
              <p className="font-sans text-lg sm:text-xl leading-[1.6] text-[#0d0b00]">
                We make it easy to arrange professional security for your
                organization
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 sm:gap-8 w-full">
              <div className="flex flex-col gap-4">
                <div className="text-[#003366] font-serif text-4xl font-bold">
                  01
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#0d0b00]">
                  Initial consultation
                </h3>
                <p className="font-sans text-lg leading-[1.6] text-[#0d0b00]">
                  We meet with your team to understand your facility, schedule,
                  and specific security concerns.
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <div className="text-[#003366] font-serif text-4xl font-bold">
                  02
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#0d0b00]">
                  Custom plan design
                </h3>
                <p className="font-sans text-lg leading-[1.6] text-[#0d0b00]">
                  Our coordinators develop a tailored security plan that fits
                  your needs and budget.
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <div className="text-[#003366] font-serif text-4xl font-bold">
                  03
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#0d0b00]">
                  Team assignment
                </h3>
                <p className="font-sans text-lg leading-[1.6] text-[#0d0b00]">
                  We match you with experienced volunteers and coordinate all
                  scheduling and logistics.
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <div className="text-[#003366] font-serif text-4xl font-bold">
                  04
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#0d0b00]">
                  Ongoing support
                </h3>
                <p className="font-sans text-lg leading-[1.6] text-[#0d0b00]">
                  Regular check-ins and adjustments ensure your security coverage
                  continues to meet your needs.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Additional Services Section */}
        <section className="bg-white py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-12 sm:gap-16 md:gap-20 items-center">
            <div className="flex flex-col gap-4 items-center max-w-[768px] text-center">
              <p className="font-sans text-base font-semibold text-[#0d0b00]">
                Additional Options
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.2] tracking-[0.6px] text-[#0d0b00]">
                Enhanced security solutions
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full">
              <Card
                title="Security assessments"
                description="Professional evaluation of your facility's vulnerabilities and recommendations"
                action="Learn"
                iconName="assessment"
                variant="icon"
                iconColor="#003366"
              />
              <Card
                title="Training workshops"
                description="Staff education on emergency procedures and threat awareness"
                action="Learn"
                iconName="school"
                variant="icon"
                iconColor="#003366"
              />
              <Card
                title="Communication systems"
                description="Coordination protocols and emergency contact procedures"
                action="Learn"
                iconName="contact_phone"
                variant="icon"
                iconColor="#003366"
              />
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-white py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-12 sm:gap-16 md:gap-20 items-center">
            <div className="flex flex-col gap-8 items-center max-w-[768px] text-center">
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[60px] font-bold leading-[1.2] tracking-[0.6px] text-[#0d0b00]">
                Ready to enhance your security
              </h2>
              <p className="font-sans text-lg sm:text-xl md:text-[20px] leading-[1.6] text-[#0d0b00]">
                Let's discuss how we can provide professional protection for your
                school, church, or organization.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-start">
                <Link
                  href="/contact"
                  className="w-full sm:w-auto bg-[#003366] border border-[#003366] text-white px-6 py-2.5 text-base sm:text-lg font-medium hover:bg-[#002244] transition-colors text-center"
                >
                  Request Services
                </Link>
                <Link
                  href="/volunteer"
                  className="w-full sm:w-auto border border-[rgba(13,11,0,0.15)] text-[#0d0b00] px-6 py-2.5 text-base sm:text-lg font-medium hover:bg-[#f0f0f0] transition-colors text-center"
                >
                  Join Our Team
                </Link>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
}
