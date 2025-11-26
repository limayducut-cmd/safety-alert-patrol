import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Card from "@/components/Card";
import Footer from "@/components/Footer";

export default function GetInvolved() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans">
      <Nav />
      <main className="flex-1 w-full bg-white">
        {/* Hero Section */}
        <div className="bg-white py-28 px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col items-center gap-20">
            <div className="flex flex-col items-center gap-8 max-w-[768px] w-full text-center">
              <h1 className="font-serif text-[84px] font-bold leading-[1.1] tracking-[0.84px] text-[#0d0b00]">
                Join the mission
              </h1>
              <p className="font-sans text-[20px] leading-[1.6] text-[#0d0b00]">
                Whether you're a veteran looking to continue your service, a
                community member who wants to support local safety, or an
                organization seeking partnership opportunities, there's a place
                for you at Safety Alert Patrol.
              </p>
              <div className="flex gap-4 items-start mt-8">
                <Link
                  href="/volunteer"
                  className="bg-[#003366] border border-[#003366] text-white px-6 py-2.5 text-lg font-medium hover:bg-opacity-90 transition-colors"
                >
                  Volunteer Today
                </Link>
                <Link
                  href="/donate"
                  className="border border-[rgba(13,11,0,0.15)] text-[#0d0b00] px-6 py-2.5 text-lg font-medium hover:bg-[#f0f0f0] transition-colors"
                >
                  Support Our Work
                </Link>
              </div>
            </div>
            <div className="w-full aspect-[1280/720] relative rounded-[40px] overflow-hidden">
              <Image
                src="/dac7f50a327c8102a5acf41e362e8f3bb001a854.jpg"
                alt="Get involved with Safety Alert Patrol"
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                style={{ objectFit: "cover", objectPosition: "center" }}
                className="pointer-events-none"
              />
            </div>
          </div>
        </div>

        {/* Ways to Get Involved Section */}
        <section className="bg-white py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-12 sm:gap-16 md:gap-20 items-center">
            <div className="flex flex-col gap-4 items-center max-w-[768px] text-center">
              <p className="font-sans text-base font-semibold text-[#0d0b00]">
                Opportunities
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.2] tracking-[0.6px] text-[#0d0b00]">
                Ways to make an impact
              </h2>
              <p className="font-sans text-lg sm:text-xl leading-[1.6] text-[#0d0b00]">
                Every contribution helps build safer, stronger communities
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 w-full">
              <Card
                title="Volunteer as patrol"
                description="Join our team of dedicated professionals providing security services"
                action="Apply"
                iconName="badge"
                variant="icon"
                iconColor="#003366"
              />
              <Card
                title="Donate to the cause"
                description="Financial support helps us expand our reach and serve more communities"
                action="Give"
                iconName="volunteer_activism"
                variant="icon"
                iconColor="#003366"
              />
              <Card
                title="Partner with us"
                description="Organizations can collaborate to strengthen community safety initiatives"
                action="Connect"
                iconName="handshake"
                variant="icon"
                iconColor="#003366"
              />
              <Card
                title="Spread the word"
                description="Share our mission and help us reach more people who need our services"
                action="Share"
                iconName="campaign"
                variant="icon"
                iconColor="#003366"
              />
            </div>
          </div>
        </section>

        {/* Volunteer Section */}
        <section className="bg-white py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row gap-12 md:gap-16 items-center">
            <div className="flex-1 w-full aspect-[600/700] relative rounded-[32px] overflow-hidden">
              <Image
                src="/936bbebb3f008e15e2c8311a6de9b19eaab1d475.jpg"
                alt="Volunteer with us"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
                className="pointer-events-none"
              />
            </div>
            <div className="flex-1 flex flex-col gap-6">
              <p className="font-sans text-base font-semibold text-[#0d0b00]">
                Volunteer
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.2] tracking-[0.6px] text-[#0d0b00]">
                Serve your community again
              </h2>
              <p className="font-sans text-lg leading-[1.6] text-[#0d0b00]">
                If you're a veteran or retired law enforcement officer, you
                already have the skills needed to make a real difference. Our
                volunteer patrol program connects your experience with
                organizations that need reliable security services.
              </p>
              <p className="font-sans text-lg leading-[1.6] text-[#0d0b00]">
                Volunteers commit to flexible schedules that work around your
                life. Whether you can give a few hours a week or more, your
                presence provides peace of mind to schools, churches, and
                community centers that depend on professional protection.
              </p>
              <div className="flex flex-col gap-3">
                <div className="flex items-start gap-3">
                  <div className="text-[#003366] mt-1">✓</div>
                  <p className="font-sans text-lg text-[#0d0b00]">
                    Flexible scheduling that respects your time
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-[#003366] mt-1">✓</div>
                  <p className="font-sans text-lg text-[#0d0b00]">
                    Ongoing training and support from experienced coordinators
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="text-[#003366] mt-1">✓</div>
                  <p className="font-sans text-lg text-[#0d0b00]">
                    Meaningful work that strengthens your community
                  </p>
                </div>
              </div>
              <Link
                href="/volunteer"
                className="bg-[#003366] border border-[#003366] text-white px-6 py-2.5 text-lg font-medium hover:bg-[#002244] transition-colors text-center w-fit"
              >
                Apply to Volunteer
              </Link>
            </div>
          </div>
        </section>

        {/* Donate Section */}
        <section className="bg-white py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row-reverse gap-12 md:gap-16 items-center">
            <div className="flex-1 w-full aspect-[600/700] relative rounded-[32px] overflow-hidden">
              <Image
                src="/28404f18135e3633c9dbc5645d1d48f4c1a17fac.jpg"
                alt="Support our mission"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
                className="pointer-events-none"
              />
            </div>
            <div className="flex-1 flex flex-col gap-6">
              <p className="font-sans text-base font-semibold text-[#0d0b00]">
                Support
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.2] tracking-[0.6px] text-[#0d0b00]">
                Fuel community safety
              </h2>
              <p className="font-sans text-lg leading-[1.6] text-[#0d0b00]">
                As a nonprofit organization, we rely on generous donations to
                sustain and expand our patrol services. Every dollar you
                contribute goes directly toward training volunteers, coordinating
                patrols, and ensuring that schools and churches have access to
                professional security.
              </p>
              <p className="font-sans text-lg leading-[1.6] text-[#0d0b00]">
                Your financial support helps us serve organizations that might
                not otherwise afford security services. We operate with complete
                transparency, and you can see exactly how your contribution makes
                communities safer.
              </p>
              <div className="flex flex-col gap-4 p-6 border border-[#e0e0e0] rounded-lg">
                <h3 className="font-serif text-2xl font-bold text-[#0d0b00]">
                  Where your donation goes
                </h3>
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-center">
                    <span className="font-sans text-base text-[#0d0b00]">
                      Patrol operations
                    </span>
                    <span className="font-sans text-base font-semibold text-[#003366]">
                      60%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-sans text-base text-[#0d0b00]">
                      Training and development
                    </span>
                    <span className="font-sans text-base font-semibold text-[#003366]">
                      25%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-sans text-base text-[#0d0b00]">
                      Administration
                    </span>
                    <span className="font-sans text-base font-semibold text-[#003366]">
                      15%
                    </span>
                  </div>
                </div>
              </div>
              <Link
                href="/donate"
                className="bg-[#003366] border border-[#003366] text-white px-6 py-2.5 text-lg font-medium hover:bg-[#002244] transition-colors text-center w-fit"
              >
                Make a Donation
              </Link>
            </div>
          </div>
        </section>

        {/* Partnership Section */}
        <section className="bg-white py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-12 sm:gap-16 md:gap-20">
            <div className="flex flex-col gap-4 max-w-[768px]">
              <p className="font-sans text-base font-semibold text-[#0d0b00]">
                Partnerships
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.2] tracking-[0.6px] text-[#0d0b00]">
                Build something bigger together
              </h2>
              <p className="font-sans text-lg sm:text-xl leading-[1.6] text-[#0d0b00]">
                We collaborate with businesses, foundations, and community
                organizations to expand our reach and deepen our impact. Partner
                organizations help us innovate, scale our services, and serve
                more communities in need.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 w-full">
              <Card
                tagline="Corporate"
                title="Business partnerships"
                description="Companies can sponsor patrols, provide resources, or offer employee volunteer programs"
                action="Partner"
                imgCard="/0f01b728a33602fb3f653d28a0b6eaed65da9a28.jpg"
                variant="image"
              />
              <Card
                tagline="Community"
                title="Organizational alliances"
                description="Nonprofits and community groups can coordinate efforts to maximize safety impact"
                action="Collaborate"
                imgCard="/c0935a03015129ce5e7b197b3b40705e38567579.jpg"
                variant="image"
              />
              <Card
                tagline="Educational"
                title="Training partnerships"
                description="Security training providers can help us develop and deliver professional development"
                action="Connect"
                imgCard="/28404f18135e3633c9dbc5645d1d48f4c1a17fac.jpg"
                variant="image"
              />
            </div>
          </div>
        </section>

        {/* How to Start Section */}
        <section className="bg-white py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-12 sm:gap-16 md:gap-20 items-center">
            <div className="flex flex-col gap-4 items-center max-w-[768px] text-center">
              <p className="font-sans text-base font-semibold text-[#0d0b00]">
                Getting Started
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[60px] font-bold leading-[1.2] tracking-[0.6px] text-[#0d0b00]">
                Take the first step today
              </h2>
              <p className="font-sans text-lg sm:text-xl md:text-[20px] leading-[1.6] text-[#0d0b00]">
                Getting involved is simple and straightforward
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 w-full">
              <div className="flex flex-col gap-4 p-6 border border-[#e0e0e0] rounded-[24px]">
                <div className="text-[#003366] font-serif text-4xl font-bold">
                  01
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#0d0b00]">
                  Choose your path
                </h3>
                <p className="font-sans text-lg leading-[1.6] text-[#0d0b00]">
                  Decide how you want to contribute—volunteer your time, donate
                  resources, or explore partnership opportunities that align with
                  your goals.
                </p>
              </div>
              <div className="flex flex-col gap-4 p-6 border border-[#e0e0e0] rounded-[24px]">
                <div className="text-[#003366] font-serif text-4xl font-bold">
                  02
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#0d0b00]">
                  Connect with our team
                </h3>
                <p className="font-sans text-lg leading-[1.6] text-[#0d0b00]">
                  Reach out through our website or contact us directly. We'll
                  answer your questions and guide you through the next steps in
                  your journey.
                </p>
              </div>
              <div className="flex flex-col gap-4 p-6 border border-[#e0e0e0] rounded-[24px]">
                <div className="text-[#003366] font-serif text-4xl font-bold">
                  03
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#0d0b00]">
                  Start making impact
                </h3>
                <p className="font-sans text-lg leading-[1.6] text-[#0d0b00]">
                  Begin your involvement and see firsthand how your contribution
                  strengthens community safety and supports those who serve.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="bg-white py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-12 sm:gap-16 md:gap-20 items-center">
            <div className="flex flex-col gap-8 items-center max-w-[768px] text-center">
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[60px] font-bold leading-[1.2] tracking-[0.6px] text-[#0d0b00]">
                Your community needs you
              </h2>
              <p className="font-sans text-lg sm:text-xl md:text-[20px] leading-[1.6] text-[#0d0b00]">
                Every contribution, big or small, helps us build safer
                communities where families and congregations can thrive without
                fear.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-start">
                <Link
                  href="/volunteer"
                  className="w-full sm:w-auto bg-[#003366] border border-[#003366] text-white px-6 py-2.5 text-base sm:text-lg font-medium hover:bg-[#002244] transition-colors text-center"
                >
                  Volunteer Now
                </Link>
                <Link
                  href="/donate"
                  className="w-full sm:w-auto border border-[rgba(13,11,0,0.15)] text-[#0d0b00] px-6 py-2.5 text-base sm:text-lg font-medium hover:bg-[#f0f0f0] transition-colors text-center"
                >
                  Donate Today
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
