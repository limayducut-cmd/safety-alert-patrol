import Image from 'next/image';
import { Icon } from "@mui/material";

const imgNonprofitIntegrity = "/c0935a03015129ce5e7b197b3b40705e38567579.jpg";

export default function NonprofitIntegrity() {
  return (
    <section className="bg-[#e5eaef] flex flex-col gap-20 items-center px-16 py-28">
      <div className="flex flex-col gap-20 items-start max-w-[1280px] w-full">
        <div className="flex gap-20 items-center w-full">
          <div className="flex flex-1 flex-col gap-8 items-start">
            <div className="flex flex-col gap-8 items-start w-full">
              <div className="flex flex-col gap-4 items-start w-full">
                <div className="flex items-center">
                  <p className="font-semibold text-base leading-6 text-[#0d0b00]">
                    Foundation
                  </p>
                </div>
                <div className="flex flex-col gap-6 items-start text-[#0d0b00] w-full">
                  <h2 className="font-bold text-[60px] leading-[72px] tracking-[0.6px] w-full font-serif">
                    Nonprofit integrity at the core
                  </h2>
                  <p className="text-xl leading-8 w-full">
                    Safety Alert Patrol operates as a nonprofit where retired military and law enforcement officers serve their communities without compromise. Every dollar goes directly toward our mission, and we answer to our people with complete transparency.
                  </p>
                </div>
              </div>
              <ul className="flex flex-col gap-4 items-start w-full list-disc pl-7 text-lg leading-7 text-[#0d0b00]">
                <li>Veteran-led decisions rooted in real experience</li>
                <li>Every resource dedicated to community protection</li>
                <li>Open books, honest accounting, no exceptions</li>
              </ul>
            </div>
            <div className="flex gap-6 items-center">
              <button className="border border-[rgba(13,11,0,0.15)] px-6 py-2.5 rounded text-lg font-medium text-[#0d0b00]">
                Support
              </button>
              <button className="flex items-center gap-2 text-[#0d0b00] font-sans text-lg font-medium">
                Learn
                <Icon
                  className="material-symbols-outlined"
                  style={{ fontSize: "1.25rem" }}
                >
                  chevron_right
                </Icon>
              </button>
            </div>
          </div>
          <div className="flex-1 relative aspect-[600/640] rounded-[40px] overflow-hidden">
            <Image
              src={imgNonprofitIntegrity}
              alt="Nonprofit integrity"
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}