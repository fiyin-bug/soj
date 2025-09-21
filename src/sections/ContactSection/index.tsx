import { ContactInfo } from "@/sections/ContactSection/components/ContactInfo";
import { MapContainer } from "@/sections/ContactSection/components/MapContainer";

export const ContactSection = () => {
  return (
    <section id="contact" className="bg-white box-border caret-transparent py-20">
      <div className="box-border caret-transparent max-w-none w-full mx-auto px-4 md:max-w-screen-xl">
        <div className="box-border caret-transparent text-center mb-16">
          <h2 className="text-gray-800 text-4xl font-bold box-border caret-transparent leading-10 mb-4">
            Get In Touch
          </h2>
          <p className="text-gray-600 text-xl box-border caret-transparent leading-7">
            Ready to experience the SparkleClean difference? Contact us today!
          </p>
        </div>
        <div className="box-border caret-transparent gap-x-12 grid grid-cols-[repeat(1,minmax(0px,1fr))] gap-y-12 md:grid-cols-[repeat(2,minmax(0px,1fr))]">
          <ContactInfo />
          <MapContainer />
        </div>
      </div>
    </section>
  );
};
