import { BookingForm } from "@/sections/BookingSection/components/BookingForm";
import { ContactCTA } from "@/sections/BookingSection/components/ContactCTA";

export const BookingSection = () => {
  return (
    <section id="booking" className="bg-blue-50 box-border caret-transparent py-20">
      <div className="box-border caret-transparent max-w-none w-full mx-auto px-4 md:max-w-screen-xl">
        <div className="box-border caret-transparent text-center mb-16">
          <h2 className="text-gray-800 text-4xl font-bold box-border caret-transparent leading-10 mb-4">
            Book Your Cleaning Service
          </h2>
          <p className="text-gray-600 text-xl box-border caret-transparent leading-7 max-w-screen-md mx-auto">
            Ready to experience professional cleaning? Fill out the form below
            and we&#39;ll get back to you with a free quote within 24 hours.
          </p>
        </div>
        <div className="bg-white shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.1)_0px_10px_15px_-3px,rgba(0,0,0,0.1)_0px_4px_6px_-4px] box-border caret-transparent max-w-4xl mx-auto p-8 rounded-xl">
          <BookingForm />
        </div>
        <ContactCTA />
      </div>
    </section>
  );
};
