import Image from 'next/image';
import Link from 'next/link';

const logoWide = '/2bda5a0f-fa2d-4db5-affb-8514a214f217.svg';
const divider = 'https://www.figma.com/api/mcp/asset/1f642316-3f8c-4ae6-86bd-8c87b10a45a6';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white py-20 px-16">
      <div className="max-w-[1280px] mx-auto flex flex-col gap-20">
        <div className="flex justify-between">
          <div className="flex flex-col gap-8">
            <div className="w-[84px] h-[36px] relative">
              <Image src={logoWide} alt="Safety Alert Patrol" layout="fill" objectFit="contain" unoptimized />
            </div>
            <div className="flex flex-wrap gap-8 max-w-[480px] text-[#0d0b00] text-base font-semibold">
              <Link href="/about">About us</Link>
              <Link href="/services">Services</Link>
              <Link href="/get-involved">Get involved</Link>
              <Link href="/contact">Contact</Link>
              <Link href="/updates">Updates</Link>
            </div>
          </div>
          <div className="w-[400px] flex flex-col gap-4">
            <p className="text-lg font-semibold text-[#0d0b00]">Email</p>
            <div className="flex flex-col gap-3">
              <div className="flex h-12">
                <input
                  type="email"
                  placeholder="Enter email address"
                  className="flex-grow border border-[rgba(13,11,0,0.15)] px-3 py-2 text-lg"
                />
                <button className="border border-[rgba(13,11,0,0.15)] px-6 py-2.5 text-lg font-medium">
                  Join
                </button>
              </div>
              <p className="text-xs text-[#0d0b00]">
                By subscribing you agree to our{' '}
                <Link href="/privacy-policy" className="underline">
                  Privacy Policy
                </Link>
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center gap-8">
          <div className="w-full h-[1px] bg-[#0d0b00]" />
          <div className="flex justify-between w-full text-base text-[#0d0b00]">
            <div className="flex gap-6">
              <Link href="/privacy-policy" className="underline">Privacy Policy</Link>
              <Link href="/terms-of-service" className="underline">Terms of Service</Link>
              <Link href="/cookies-settings" className="underline">Cookies Settings</Link>
            </div>
            <p>© 2025 Safety Alert Patrol. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;