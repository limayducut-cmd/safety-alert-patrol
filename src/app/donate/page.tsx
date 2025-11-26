import Image from "next/image";
import Link from "next/link";
import Nav from "@/components/Nav";
import Card from "@/components/Card";
import Footer from "@/components/Footer";

export default function Donate() {
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans">
      <Nav />
      <main className="flex-1 w-full bg-white">
        {/* Hero Section */}
        <div className="bg-white py-28 px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col items-center gap-20">
            <div className="flex flex-col items-center gap-8 max-w-[768px] w-full text-center">
              <h1 className="font-serif text-[84px] font-bold leading-[1.1] tracking-[0.84px] text-[#0d0b00]">
                Support safer communities
              </h1>
              <p className="font-sans text-[20px] leading-[1.6] text-[#0d0b00]">
                Your donation helps us provide professional security services to
                schools and churches that need protection. Every dollar goes
                directly toward training volunteers, coordinating patrols, and
                making community safety accessible to all.
              </p>
              <div className="flex gap-4 items-start mt-8">
                <Link
                  href="#donate-now"
                  className="bg-[#003366] border border-[#003366] text-white px-6 py-2.5 text-lg font-medium hover:bg-opacity-90 transition-colors"
                >
                  Donate Now
                </Link>
                <Link
                  href="#impact"
                  className="border border-[rgba(13,11,0,0.15)] text-[#0d0b00] px-6 py-2.5 text-lg font-medium hover:bg-[#f0f0f0] transition-colors"
                >
                  See Our Impact
                </Link>
              </div>
            </div>
            <div className="w-full aspect-[1280/720] relative rounded-[40px] overflow-hidden">
              <Image
                src="/936bbebb3f008e15e2c8311a6de9b19eaab1d475.jpg"
                alt="Community support through donations"
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                style={{ objectFit: "cover", objectPosition: "center" }}
                className="pointer-events-none"
              />
            </div>
          </div>
        </div>

        {/* Why Donate Section */}
        <section className="bg-white py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-12 sm:gap-16 md:gap-20 items-center">
            <div className="flex flex-col gap-4 items-center max-w-[768px] text-center">
              <p className="font-sans text-base font-semibold text-[#0d0b00]">
                Why Give
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.2] tracking-[0.6px] text-[#0d0b00]">
                Your impact on community safety
              </h2>
              <p className="font-sans text-lg sm:text-xl leading-[1.6] text-[#0d0b00]">
                Every contribution strengthens the security network protecting
                our schools and places of worship
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 w-full">
              <Card
                title="Fund patrol operations"
                description="Support ongoing security coverage for schools and churches in need"
                action="Learn"
                iconName="shield_person"
                variant="icon"
                iconColor="#003366"
              />
              <Card
                title="Train volunteers"
                description="Enable professional development programs for our security teams"
                action="Learn"
                iconName="model_training"
                variant="icon"
                iconColor="#003366"
              />
              <Card
                title="Expand services"
                description="Help us reach more communities that need reliable protection"
                action="Learn"
                iconName="trending_up"
                variant="icon"
                iconColor="#003366"
              />
              <Card
                title="Build resources"
                description="Invest in equipment and systems that enhance security effectiveness"
                action="Learn"
                iconName="inventory_2"
                variant="icon"
                iconColor="#003366"
              />
            </div>
          </div>
        </section>

        {/* How Donations Work Section */}
        <section className="bg-white py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row gap-12 md:gap-16 items-center">
            <div className="flex-1 flex flex-col gap-6">
              <p className="font-sans text-base font-semibold text-[#0d0b00]">
                Transparency
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.2] tracking-[0.6px] text-[#0d0b00]">
                Where your money goes
              </h2>
              <p className="font-sans text-lg leading-[1.6] text-[#0d0b00]">
                As a nonprofit organization, we operate with complete financial
                transparency. Every donation is carefully allocated to maximize
                impact on community safety while maintaining the highest
                standards of accountability.
              </p>
              <p className="font-sans text-lg leading-[1.6] text-[#0d0b00]">
                We publish detailed financial reports annually and maintain open
                communication with all donors about how their contributions make
                a difference. Your trust is essential to our mission, and we
                honor it through responsible stewardship of every dollar.
              </p>
              <div className="flex flex-col gap-4 p-6 border-2 border-[#003366] rounded-lg bg-[#f8f9fa]">
                <h3 className="font-serif text-2xl font-bold text-[#0d0b00]">
                  Financial Breakdown
                </h3>
                <div className="flex flex-col gap-3">
                  <div className="flex justify-between items-center">
                    <span className="font-sans text-base text-[#0d0b00]">
                      Security Operations
                    </span>
                    <span className="font-sans text-lg font-bold text-[#003366]">
                      65%
                    </span>
                  </div>
                  <div className="w-full bg-[#e0e0e0] h-2 rounded">
                    <div className="bg-[#003366] h-2 rounded" style={{ width: '65%' }}></div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-sans text-base text-[#0d0b00]">
                      Training & Development
                    </span>
                    <span className="font-sans text-lg font-bold text-[#003366]">
                      20%
                    </span>
                  </div>
                  <div className="w-full bg-[#e0e0e0] h-2 rounded">
                    <div className="bg-[#003366] h-2 rounded" style={{ width: '20%' }}></div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-sans text-base text-[#0d0b00]">
                      Administration
                    </span>
                    <span className="font-sans text-lg font-bold text-[#003366]">
                      15%
                    </span>
                  </div>
                  <div className="w-full bg-[#e0e0e0] h-2 rounded">
                    <div className="bg-[#003366] h-2 rounded" style={{ width: '15%' }}></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex-1 w-full aspect-[600/700] relative rounded-[32px] overflow-hidden">
              <Image
                src="/c0935a03015129ce5e7b197b3b40705e38567579.jpg"
                alt="Financial transparency"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
                className="pointer-events-none"
              />
            </div>
          </div>
        </section>

        {/* Donation Levels Section */}
        <section className="bg-white py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-12 sm:gap-16 md:gap-20 items-center">
            <div className="flex flex-col gap-4 items-center max-w-[768px] text-center">
              <p className="font-sans text-base font-semibold text-[#0d0b00]">
                Ways to Give
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[60px] font-bold leading-[1.2] tracking-[0.6px] text-[#0d0b00]">
                Choose your contribution level
              </h2>
              <p className="font-sans text-lg sm:text-xl md:text-[20px] leading-[1.6] text-[#0d0b00]">
                Every amount makes a meaningful difference in community security
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 w-full">
              <div className="flex flex-col gap-6 p-8 border-2 border-[#e0e0e0] rounded-[24px] bg-white hover:border-[#003366] transition-colors">
                <div className="flex flex-col gap-2">
                  <h3 className="font-serif text-3xl font-bold text-[#0d0b00]">
                    Community Guardian
                  </h3>
                  <div className="text-[#003366] font-serif text-5xl font-bold">
                    $50
                  </div>
                  <p className="font-sans text-base text-[#0d0b00]">
                    Monthly or one-time
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex items-start gap-3">
                    <div className="text-[#003366] mt-1">✓</div>
                    <p className="font-sans text-base text-[#0d0b00]">
                      Supports 2 hours of patrol coverage
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="text-[#003366] mt-1">✓</div>
                    <p className="font-sans text-base text-[#0d0b00]">
                      Quarterly impact updates
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="text-[#003366] mt-1">✓</div>
                    <p className="font-sans text-base text-[#0d0b00]">
                      Recognition on donor wall
                    </p>
                  </div>
                </div>
                <Link
                  href="#donate-now"
                  className="w-full bg-white border-2 border-[#003366] text-[#003366] px-6 py-2.5 text-lg font-medium hover:bg-[#003366] hover:text-white transition-colors text-center mt-auto"
                >
                  Give $50
                </Link>
              </div>

              <div className="flex flex-col gap-6 p-8 border-2 border-[#003366] rounded-[24px] bg-[#f8f9fa] relative">
                <div className="absolute top-0 right-8 bg-[#003366] text-white px-4 py-1 text-sm font-semibold rounded-b">
                  POPULAR
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-serif text-3xl font-bold text-[#0d0b00]">
                    Safety Advocate
                  </h3>
                  <div className="text-[#003366] font-serif text-5xl font-bold">
                    $150
                  </div>
                  <p className="font-sans text-base text-[#0d0b00]">
                    Monthly or one-time
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex items-start gap-3">
                    <div className="text-[#003366] mt-1">✓</div>
                    <p className="font-sans text-base text-[#0d0b00]">
                      Covers full day of school patrol
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="text-[#003366] mt-1">✓</div>
                    <p className="font-sans text-base text-[#0d0b00]">
                      Monthly detailed impact reports
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="text-[#003366] mt-1">✓</div>
                    <p className="font-sans text-base text-[#0d0b00]">
                      Invitation to annual donor event
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="text-[#003366] mt-1">✓</div>
                    <p className="font-sans text-base text-[#0d0b00]">
                      Priority donor support
                    </p>
                  </div>
                </div>
                <Link
                  href="#donate-now"
                  className="w-full bg-[#003366] border-2 border-[#003366] text-white px-6 py-2.5 text-lg font-medium hover:bg-[#002244] transition-colors text-center mt-auto"
                >
                  Give $150
                </Link>
              </div>

              <div className="flex flex-col gap-6 p-8 border-2 border-[#e0e0e0] rounded-[24px] bg-white hover:border-[#003366] transition-colors">
                <div className="flex flex-col gap-2">
                  <h3 className="font-serif text-3xl font-bold text-[#0d0b00]">
                    Security Champion
                  </h3>
                  <div className="text-[#003366] font-serif text-5xl font-bold">
                    $500
                  </div>
                  <p className="font-sans text-base text-[#0d0b00]">
                    Monthly or one-time
                  </p>
                </div>
                <div className="flex flex-col gap-3">
                  <div className="flex items-start gap-3">
                    <div className="text-[#003366] mt-1">✓</div>
                    <p className="font-sans text-base text-[#0d0b00]">
                      Funds entire week of protection
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="text-[#003366] mt-1">✓</div>
                    <p className="font-sans text-base text-[#0d0b00]">
                      Personal impact briefings
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="text-[#003366] mt-1">✓</div>
                    <p className="font-sans text-base text-[#0d0b00]">
                      VIP access to all events
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="text-[#003366] mt-1">✓</div>
                    <p className="font-sans text-base text-[#0d0b00]">
                      Recognition in annual report
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="text-[#003366] mt-1">✓</div>
                    <p className="font-sans text-base text-[#0d0b00]">
                      Direct access to leadership
                    </p>
                  </div>
                </div>
                <Link
                  href="#donate-now"
                  className="w-full bg-white border-2 border-[#003366] text-[#003366] px-6 py-2.5 text-lg font-medium hover:bg-[#003366] hover:text-white transition-colors text-center mt-auto"
                >
                  Give $500
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Other Ways to Give Section */}
        <section className="bg-white py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-12 sm:gap-16 md:gap-20 items-center">
            <div className="flex flex-col gap-4 items-center max-w-[768px] text-center">
              <p className="font-sans text-base font-semibold text-[#0d0b00]">
                More Options
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.2] tracking-[0.6px] text-[#0d0b00]">
                Additional ways to contribute
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full">
              <Card
                title="Corporate matching"
                description="Double your impact by checking if your employer matches charitable donations"
                action="Learn"
                iconName="business"
                variant="icon"
                iconColor="#003366"
              />
              <Card
                title="Planned giving"
                description="Include Safety Alert Patrol in your estate planning or legacy gifts"
                action="Learn"
                iconName="account_balance_wallet"
                variant="icon"
                iconColor="#003366"
              />
              <Card
                title="In-kind donations"
                description="Contribute equipment, vehicles, or professional services to support operations"
                action="Learn"
                iconName="local_shipping"
                variant="icon"
                iconColor="#003366"
              />
            </div>
          </div>
        </section>

        {/* Impact Stories Section */}
        <section className="bg-white py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-16">
          <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row-reverse gap-12 md:gap-16 items-center">
            <div className="flex-1 flex flex-col gap-6">
              <p className="font-sans text-base font-semibold text-[#0d0b00]" id="impact">
                Real Impact
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.2] tracking-[0.6px] text-[#0d0b00]">
                Stories from the field
              </h2>
              <div className="flex flex-col gap-6 p-6 bg-[#f8f9fa] rounded-lg border-l-4 border-[#003366]">
                <p className="font-sans text-lg italic leading-[1.6] text-[#0d0b00]">
                  "Thanks to donor support, we now have consistent security
                  coverage during our Sunday services. Our congregation can
                  worship in peace, knowing that trained professionals are
                  watching over us. This gift has transformed how safe our
                  families feel."
                </p>
                <div className="flex flex-col gap-1">
                  <p className="font-sans text-base font-semibold text-[#0d0b00]">
                    Pastor Michael Rodriguez
                  </p>
                  <p className="font-sans text-sm text-[#0d0b00]">
                    Community Hope Church
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-6 p-6 bg-[#f8f9fa] rounded-lg border-l-4 border-[#003366]">
                <p className="font-sans text-lg italic leading-[1.6] text-[#0d0b00]">
                  "The patrol program has been a game-changer for our school.
                  Parents notice the difference immediately, and our staff can
                  focus on education instead of worrying about security. Every
                  donation to this program protects our students."
                </p>
                <div className="flex flex-col gap-1">
                  <p className="font-sans text-base font-semibold text-[#0d0b00]">
                    Sarah Thompson, Principal
                  </p>
                  <p className="font-sans text-sm text-[#0d0b00]">
                    Jefferson Elementary School
                  </p>
                </div>
              </div>
            </div>
            <div className="flex-1 w-full aspect-[600/700] relative rounded-[32px] overflow-hidden">
              <Image
                src="/28404f18135e3633c9dbc5645d1d48f4c1a17fac.jpg"
                alt="Impact of donations"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
                className="pointer-events-none"
              />
            </div>
          </div>
        </section>

        {/* Tax Information Section */}
        <section className="bg-white py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-16">
          <div className="max-w-[1280px] mx-auto">
            <div className="flex flex-col gap-8 p-8 border-2 border-[#003366] rounded-[24px] bg-[#f8f9fa]">
              <div className="flex flex-col gap-4">
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0d0b00]">
                  Tax-deductible donations
                </h2>
                <p className="font-sans text-lg leading-[1.6] text-[#0d0b00]">
                  Safety Alert Patrol is a registered 501(c)(3) nonprofit
                  organization. All donations are tax-deductible to the fullest
                  extent permitted by law. Our Tax ID number is 12-3456789.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex flex-col gap-2">
                  <div className="text-[#003366]">
                    <span className="material-symbols-outlined text-4xl">receipt_long</span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#0d0b00]">
                    Instant receipts
                  </h3>
                  <p className="font-sans text-base text-[#0d0b00]">
                    Receive your tax receipt immediately after donation
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="text-[#003366]">
                    <span className="material-symbols-outlined text-4xl">verified</span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#0d0b00]">
                    Fully compliant
                  </h3>
                  <p className="font-sans text-base text-[#0d0b00]">
                    All donations meet IRS requirements for deductibility
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="text-[#003366]">
                    <span className="material-symbols-outlined text-4xl">lock</span>
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#0d0b00]">
                    Secure processing
                  </h3>
                  <p className="font-sans text-base text-[#0d0b00]">
                    Your payment information is protected and encrypted
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section className="bg-white py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-16" id="donate-now">
          <div className="max-w-[1280px] mx-auto flex flex-col gap-12 sm:gap-16 md:gap-20 items-center">
            <div className="flex flex-col gap-8 items-center max-w-[768px] text-center">
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[60px] font-bold leading-[1.2] tracking-[0.6px] text-[#0d0b00]">
                Make your contribution today
              </h2>
              <p className="font-sans text-lg sm:text-xl md:text-[20px] leading-[1.6] text-[#0d0b00]">
                Your generosity creates safer schools, protected houses of
                worship, and stronger communities where families can thrive.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-start">
                <Link
                  href="#donate-form"
                  className="w-full sm:w-auto bg-[#003366] border border-[#003366] text-white px-6 py-2.5 text-base sm:text-lg font-medium hover:bg-[#002244] transition-colors text-center"
                >
                  Give Now
                </Link>
                <Link
                  href="/contact"
                  className="w-full sm:w-auto border border-[rgba(13,11,0,0.15)] text-[#0d0b00] px-6 py-2.5 text-base sm:text-lg font-medium hover:bg-[#f0f0f0] transition-colors text-center"
                >
                  Contact Us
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
