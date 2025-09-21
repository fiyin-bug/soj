import { ServiceCard } from "@/sections/ServicesSection/components/ServiceCard";
import { ServicesAccordion } from "@/sections/ServicesSection/components/ServicesAccordion";

export const ServicesSection = () => {
  return (
    <section id="services" className="bg-white box-border caret-transparent py-20">
      <div className="box-border caret-transparent max-w-none w-full mx-auto px-4 md:max-w-screen-xl">
        <div className="box-border caret-transparent text-center mb-16">
          <h2 className="text-gray-800 text-4xl font-bold box-border caret-transparent leading-10 mb-4">
            Our Cleaning Services
          </h2>
          <p className="text-gray-600 text-xl box-border caret-transparent leading-7 max-w-screen-md mx-auto">
            From regular maintenance to deep cleaning, we offer comprehensive
            cleaning solutions tailored to your needs
          </p>
        </div>
        {/* Desktop Grid View */}
        <div className="hidden md:block">
          <div className="box-border caret-transparent gap-x-8 grid grid-cols-[repeat(1,minmax(0px,1fr))] gap-y-8 md:grid-cols-[repeat(3,minmax(0px,1fr))]">
            <ServiceCard
              imageAlt="Residential Cleaning"
              title="Residential Cleaning"
              description="Complete home cleaning including kitchens, bathrooms, bedrooms, and living areas."
              features={[
                "Deep cleaning",
                "Regular maintenance",
                "Move-in/out cleaning",
              ]}
              price="Starting at €80"
              buttonText="Book Now"
              icon="ri-home-heart-line"
            />
            <ServiceCard
              imageAlt="Commercial Cleaning"
              title="Commercial Cleaning"
              description="Professional office and business cleaning to maintain a productive work environment."
              features={[
                "Daily/weekly service",
                "Sanitization",
                "Restroom maintenance",
              ]}
              price="Starting at €120"
              buttonText="Book Now"
              icon="ri-building-2-line"
            />
            <ServiceCard
              imageAlt="Deep Cleaning"
              title="Deep Cleaning"
              description="Intensive cleaning service that tackles every corner and hidden area of your space."
              features={[
                "Detailed scrubbing",
                "Inside appliances",
                "Window cleaning",
              ]}
              price="Starting at €150"
              buttonText="Book Now"
              icon="ri-sparkling-line"
            />
            <ServiceCard
              imageAlt="Post-Construction"
              title="Post-Construction"
              description="Specialized cleaning after renovations, construction, or remodeling projects."
              features={["Dust removal", "Debris cleanup", "Final polish"]}
              price="Starting at €200"
              buttonText="Book Now"
              icon="ri-tools-line"
            />
            <ServiceCard
              imageAlt="Move-in/Move-out"
              title="Move-in/Move-out"
              description="Complete cleaning service for moving transitions, ensuring spotless handover."
              features={[
                "Full sanitization",
                "Cabinet cleaning",
                "Appliance cleaning",
              ]}
              price="Starting at €180"
              buttonText="Book Now"
              icon="ri-truck-line"
            />
            <ServiceCard
              imageAlt="Regular Maintenance"
              title="Regular Maintenance"
              description="Ongoing cleaning service to keep your space consistently clean and fresh."
              features={[
                "Weekly/bi-weekly",
                "Customizable plans",
                "Consistent quality",
              ]}
              price="Starting at €60"
              buttonText="Book Now"
              icon="ri-calendar-check-line"
            />
          </div>
        </div>

        {/* Mobile Accordion View */}
        <ServicesAccordion />
      </div>
    </section>
  );
};
