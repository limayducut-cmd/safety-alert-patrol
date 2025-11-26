import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Card from "@/components/Card";
import Footer from "@/components/Footer";

export default function About() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans">
      <Nav />
      <main className="flex-1 w-full bg-white">
        {/* Hero Section */}
        <div className="bg-white py-28 px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col items-center gap-20">
            <div className="flex flex-col items-center gap-8 max-w-[768px] w-full text-center">
              <h1 className="font-serif text-[84px] font-bold leading-[1.1] tracking-[0.84px] text-[#0d0b00]">
                Built on service and trust
              </h1>
              <p className="font-sans text-[20px] leading-[1.6] text-[#0d0b00]">
                Safety Alert Patrol connects experienced veterans and retired
                law enforcement professionals with communities that need
                reliable, professional security. We believe every school and
                church deserves protection they can count on.
              </p>
            </div>
            <div className="w-full aspect-[1280/720] relative rounded-[40px] overflow-hidden">
              <Image
                src="/936bbebb3f008e15e2c8311a6de9b19eaab1d475.jpg"
                alt="Our team in action"
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                style={{ objectFit: "cover", objectPosition: "center" }}
                className="pointer-events-none"
              />
            </div>
          </div>
        </div>

        {/* Values Section */}
        <section className="bg-white py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-12 sm:gap-16 md:gap-20 items-center">
            <div className="flex flex-col gap-4 items-center max-w-[768px] text-center">
              <p className="font-sans text-base font-semibold text-[#0d0b00]">
                Core Values
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.2] tracking-[0.6px] text-[#0d0b00]">
                What drives us forward
              </h2>
              <p className="font-sans text-lg sm:text-xl leading-[1.6] text-[#0d0b00]">
                Our principles guide every decision and action we take
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 w-full">
              <Card
                title="Honor in service"
                description="Carrying forward the values learned in uniform to protect our neighbors"
                action="Learn"
                iconName="military_tech"
                variant="icon"
                iconColor="#003366"
              />
              <Card
                title="Community first"
                description="Putting the safety and well-being of families above all else"
                action="Learn"
                iconName="groups"
                variant="icon"
                iconColor="#003366"
              />
              <Card
                title="Complete transparency"
                description="Operating with honesty and openness in everything we do"
                action="Learn"
                iconName="verified"
                variant="icon"
                iconColor="#003366"
              />
              <Card
                title="Professional excellence"
                description="Maintaining the highest standards of training and conduct"
                action="Learn"
                iconName="workspace_premium"
                variant="icon"
                iconColor="#003366"
              />
            </div>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="bg-white py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row gap-12 md:gap-16 items-center">
            <div className="flex-1 flex flex-col gap-6">
              <p className="font-sans text-base font-semibold text-[#0d0b00]">
                Our Story
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.2] tracking-[0.6px] text-[#0d0b00]">
                From the field to our communities
              </h2>
              <p className="font-sans text-lg leading-[1.6] text-[#0d0b00]">
                Safety Alert Patrol began with a simple realization: veterans
                and retired law enforcement officers possess exactly the skills
                our communities need most. After years of protecting our nation
                and neighborhoods, these professionals still have so much to
                give.
              </p>
              <p className="font-sans text-lg leading-[1.6] text-[#0d0b00]">
                What started as informal conversations between former service
                members grew into a structured nonprofit dedicated to matching
                security expertise with community need. Today, we coordinate
                patrol services for dozens of schools and churches, ensuring
                that financial limitations never compromise safety.
              </p>
              <p className="font-sans text-lg leading-[1.6] text-[#0d0b00]">
                Every patrol shift represents more than just security coverage.
                It's a veteran finding renewed purpose, a school focusing on
                education instead of fear, and a congregation gathering in
                peace. This is what community looks like when it comes together.
              </p>
            </div>
            <div className="flex-1 w-full aspect-[600/700] relative rounded-[32px] overflow-hidden">
              <Image
                src="/c0935a03015129ce5e7b197b3b40705e38567579.jpg"
                alt="Veterans serving communities"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
                className="pointer-events-none"
              />
            </div>
          </div>
        </section>

        {/* How We Work Section */}
        <section className="bg-white py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-12 sm:gap-16 md:gap-20 items-center">
            <div className="flex flex-col gap-4 items-center max-w-[768px] text-center">
              <p className="font-sans text-base font-semibold text-[#0d0b00]">
                Our Approach
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[60px] font-bold leading-[1.2] tracking-[0.6px] text-[#0d0b00]">
                How we deliver security
              </h2>
              <p className="font-sans text-lg sm:text-xl md:text-[20px] leading-[1.6] text-[#0d0b00]">
                A proven process that prioritizes both expertise and community
                connection
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 w-full">
              <Card
                tagline="Step One"
                title="Rigorous volunteer screening"
                description="Every team member undergoes comprehensive background checks and skills verification"
                action="Details"
                imgCard="/0f01b728a33602fb3f653d28a0b6eaed65da9a28.jpg"
                variant="image"
              />
              <Card
                tagline="Step Two"
                title="Tailored patrol planning"
                description="We work with each organization to design security coverage that fits their specific needs"
                action="Details"
                imgCard="/28404f18135e3633c9dbc5645d1d48f4c1a17fac.jpg"
                variant="image"
              />
              <Card
                tagline="Step Three"
                title="Ongoing support and training"
                description="Continuous coordination ensures patrols run smoothly and volunteers stay sharp"
                action="Details"
                imgCard="/dac7f50a327c8102a5acf41e362e8f3bb001a854.jpg"
                variant="image"
              />
            </div>
          </div>
        </section>

        {/* Mission & Vision Section */}
        <section className="bg-white py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row-reverse gap-12 md:gap-16 items-center">
            <div className="flex-1 flex flex-col gap-6">
              <p className="font-sans text-base font-semibold text-[#0d0b00]">
                Purpose
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.2] tracking-[0.6px] text-[#0d0b00]">
                Our mission and vision
              </h2>
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-3">
                  <h3 className="font-serif text-2xl font-bold text-[#0d0b00]">
                    Mission
                  </h3>
                  <p className="font-sans text-lg leading-[1.6] text-[#0d0b00]">
                    To provide accessible, professional security services to
                    schools and churches by connecting them with experienced
                    veterans and retired law enforcement officers who are ready
                    to serve their communities again.
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <h3 className="font-serif text-2xl font-bold text-[#0d0b00]">
                    Vision
                  </h3>
                  <p className="font-sans text-lg leading-[1.6] text-[#0d0b00]">
                    A nation where every educational institution and place of
                    worship has access to reliable security protection,
                    delivered by those who have dedicated their lives to
                    service, regardless of financial resources.
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <h3 className="font-serif text-2xl font-bold text-[#0d0b00]">
                    Commitment
                  </h3>
                  <p className="font-sans text-lg leading-[1.6] text-[#0d0b00]">
                    We operate as a nonprofit with complete financial
                    transparency, ensuring every dollar serves our mission of
                    community safety and supporting those who volunteer their
                    time and expertise.
                  </p>
                </div>
              </div>
            </div>
            <div className="flex-1 w-full aspect-[600/700] relative rounded-[32px] overflow-hidden">
              <Image
                src="/28404f18135e3633c9dbc5645d1d48f4c1a17fac.jpg"
                alt="Our commitment to communities"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
                className="pointer-events-none"
              />
            </div>
          </div>
        </section>

        {/* Team Expertise Section */}
        <section className="bg-white py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-12 sm:gap-16 md:gap-20 items-center">
            <div className="flex flex-col gap-4 items-center max-w-[768px] text-center">
              <p className="font-sans text-base font-semibold text-[#0d0b00]">
                Expertise
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.2] tracking-[0.6px] text-[#0d0b00]">
                Who serves with us
              </h2>
              <p className="font-sans text-lg sm:text-xl leading-[1.6] text-[#0d0b00]">
                Our volunteers bring real-world experience from the most
                demanding security environments
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full">
              <Card
                title="Military veterans"
                description="Combat-tested professionals with tactical training and crisis management expertise"
                action="More"
                iconName="shield"
                variant="icon"
                iconColor="#003366"
              />
              <Card
                title="Retired law enforcement"
                description="Former officers with decades of experience in community protection and threat response"
                action="More"
                iconName="local_police"
                variant="icon"
                iconColor="#003366"
              />
              <Card
                title="Security specialists"
                description="Certified professionals trained in modern security protocols and emergency procedures"
                action="More"
                iconName="admin_panel_settings"
                variant="icon"
                iconColor="#003366"
              />
            </div>
          </div>
        </section>

        {/* Impact Stats Section */}
        <section className="bg-white py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-12 sm:gap-16 md:gap-20 items-center">
            <div className="flex flex-col gap-4 items-center max-w-[768px] text-center">
              <p className="font-sans text-base font-semibold text-[#0d0b00]">
                Impact
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.2] tracking-[0.6px] text-[#0d0b00]">
                Our reach and results
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
              <div className="flex flex-col items-center text-center gap-4">
                <div className="text-[#003366] font-serif text-5xl sm:text-6xl font-bold">
                  750+
                </div>
                <p className="font-sans text-xl font-semibold text-[#0d0b00]">
                  Patrol Hours Monthly
                </p>
                <p className="font-sans text-base leading-[1.6] text-[#0d0b00]">
                  Dedicated coverage protecting schools and churches
                </p>
              </div>
              <div className="flex flex-col items-center text-center gap-4">
                <div className="text-[#003366] font-serif text-5xl sm:text-6xl font-bold">
                  60+
                </div>
                <p className="font-sans text-xl font-semibold text-[#0d0b00]">
                  Organizations Protected
                </p>
                <p className="font-sans text-base leading-[1.6] text-[#0d0b00]">
                  Educational and religious institutions served
                </p>
              </div>
              <div className="flex flex-col items-center text-center gap-4">
                <div className="text-[#003366] font-serif text-5xl sm:text-6xl font-bold">
                  100+
                </div>
                <p className="font-sans text-xl font-semibold text-[#0d0b00]">
                  Trained Volunteers
                </p>
                <p className="font-sans text-base leading-[1.6] text-[#0d0b00]">
                  Veterans and officers ready to serve
                </p>
              </div>
              <div className="flex flex-col items-center text-center gap-4">
                <div className="text-[#003366] font-serif text-5xl sm:text-6xl font-bold">
                  100%
                </div>
                <p className="font-sans text-xl font-semibold text-[#0d0b00]">
                  Nonprofit Status
                </p>
                <p className="font-sans text-base leading-[1.6] text-[#0d0b00]">
                  Every dollar supports community safety
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-white py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-12 sm:gap-16 md:gap-20 items-center">
            <div className="flex flex-col gap-8 items-center max-w-[768px] text-center">
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[60px] font-bold leading-[1.2] tracking-[0.6px] text-[#0d0b00]">
                Become part of our mission
              </h2>
              <p className="font-sans text-lg sm:text-xl md:text-[20px] leading-[1.6] text-[#0d0b00]">
                Whether you're ready to volunteer your expertise or need
                security services for your organization, we're ready to connect.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-start">
                <Link
                  href="/volunteer"
                  className="w-full sm:w-auto bg-[#003366] border border-[#003366] text-white px-6 py-2.5 text-base sm:text-lg font-medium hover:bg-[#002244] transition-colors text-center"
                >
                  Join as Volunteer
                </Link>
                <Link
                  href="/services"
                  className="w-full sm:w-auto border border-[rgba(13,11,0,0.15)] text-[#0d0b00] px-6 py-2.5 text-base sm:text-lg font-medium hover:bg-[#f0f0f0] transition-colors text-center"
                >
                  Request Services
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
