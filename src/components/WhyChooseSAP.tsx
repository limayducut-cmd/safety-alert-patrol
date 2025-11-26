import React from 'react';
import Card from './Card';

interface WhyChooseSAPProps {
  // Add any props if needed
}

const WhyChooseSAP: React.FC<WhyChooseSAPProps> = () => {
  return (
    <section className="bg-[#fffbe5] py-16 sm:py-20 md:py-28 px-4 sm:px-8 md:px-16">
      <div className="max-w-[1280px] mx-auto flex flex-col gap-12 sm:gap-16 md:gap-20 items-center">
        <div className="flex flex-col gap-4 items-center max-w-[768px] text-center">
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.2] tracking-[0.6px] text-[#0d0b00]">
            Why choose SAP
          </h2>
          <p className="font-sans text-lg sm:text-xl leading-[1.6] text-[#0d0b00]">
            Experience meets commitment in every patrol
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 w-full">
          <Card
            title="Seasoned officers lead the way"
            description="Retired military and law enforcement expertise"
            action="Learn"
            variant="icon"
            iconName="military_tech"
            iconColor="#003366"
          />
          <Card
            title="Affordable protection for all"
            description="Flexible patrol options fit any budget"
            action="Explore"
            variant="icon"
            iconName="savings"
            iconColor="#003366"
          />
          <Card
            title="Volunteer with purpose and pride"
            description="Put your skills to work in your community"
            action="Connect"
            variant="icon"
            iconName="volunteer_activism"
            iconColor="#003366"
          />
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSAP;