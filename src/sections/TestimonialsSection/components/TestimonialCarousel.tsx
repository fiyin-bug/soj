import { TestimonialSlide } from "@/sections/TestimonialsSection/components/TestimonialSlide";

export const TestimonialCarousel = () => {
  return (
    <div className="relative box-border caret-transparent">
      <div className="box-border caret-transparent overflow-hidden">
        <div className="box-border caret-transparent flex">
          <TestimonialSlide
            testimonials={[
              {
                name: "Sarah Johnson",
                title: "Homeowner",
                testimonial:
                  "SparkleClean transformed my home! Their attention to detail is incredible, and I love coming home to a spotless house. The team is professional, reliable, and uses eco-friendly products that are safe for my kids.",
              },
              {
                name: "Michael Chen",
                imageUrl:
                  "https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20confident%20male%20business%20owner%20smiling%2C%20trustworthy%20appearance%2C%20modern%20office%20background%2C%20satisfied%20customer%20testimonial%20photo%20style&width=80&height=80&seq=testimonial2&orientation=squarish",
                title: "Business Owner",
                testimonial:
                  "Our office has never looked better! SparkleClean provides consistent, high-quality service that keeps our workspace clean and professional. Our employees and clients notice the difference.",
              },
              {
                name: "Emily Rodriguez",
                imageUrl:
                  "https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20happy%20working%20mother%20smiling%2C%20warm%20friendly%20expression%2C%20clean%20home%20background%2C%20satisfied%20customer%20testimonial%20photo%20style&width=80&height=80&seq=testimonial3&orientation=squarish",
                title: "Working Mom",
                testimonial:
                  "As a busy mom, SparkleClean is a lifesaver! They fit perfectly into my schedule and do an amazing job. I can finally spend weekends with my family instead of cleaning. Highly recommend!",
              },
            ]}
          />
          <TestimonialSlide
            testimonials={[
              {
                name: "David Thompson",
                imageUrl:
                  "https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20successful%20male%20realtor%20in%20business%20attire%20smiling%2C%20professional%20appearance%2C%20modern%20background%2C%20customer%20testimonial%20photo%20style&width=80&height=80&seq=testimonial4&orientation=squarish",
                title: "Realtor",
                testimonial:
                  "I use SparkleClean for all my property listings. Their move-out cleaning service is exceptional and helps my properties sell faster. Professional service with outstanding results every time.",
              },
              {
                name: "Lisa Park",
                imageUrl:
                  "https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20confident%20female%20small%20business%20owner%20smiling%2C%20entrepreneurial%20appearance%2C%20clean%20modern%20background%2C%20satisfied%20customer%20testimonial%20photo&width=80&height=80&seq=testimonial5&orientation=squarish",
                title: "Small Business Owner",
                testimonial:
                  "The deep cleaning service exceeded my expectations! They cleaned areas I didn't even know needed attention. My restaurant kitchen passed health inspection with flying colors thanks to their thorough work.",
              },
              {
                name: "Robert Wilson",
                imageUrl:
                  "https://readdy.ai/api/search-image?query=Professional%20portrait%20of%20mature%20male%20homeowner%20smiling%2C%20trustworthy%20friendly%20face%2C%20home%20background%2C%20satisfied%20customer%20testimonial%20photo%20style&width=80&height=80&seq=testimonial6&orientation=squarish",
                title: "Homeowner",
                testimonial:
                  "After our kitchen renovation, SparkleClean did the post-construction cleanup. They removed every trace of dust and debris. The house looked brand new! Excellent attention to detail.",
              },
            ]}
          />
        </div>
      </div>
      <button className="absolute items-center bg-white shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.1)_0px_10px_15px_-3px,rgba(0,0,0,0.1)_0px_4px_6px_-4px] caret-transparent flex h-12 justify-center text-center -translate-x-4 translate-y-[-50.0%] w-12 p-0 rounded-full left-0 top-2/4 hover:bg-gray-50">
        <i className="text-gray-600 text-xl box-border caret-transparent block leading-7 font-remixicon before:accent-auto before:box-border before:caret-transparent before:text-gray-600 before:text-xl before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-7 before:list-outside before:list-disc before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-remixicon"></i>
      </button>
      <button className="absolute items-center bg-white shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.1)_0px_10px_15px_-3px,rgba(0,0,0,0.1)_0px_4px_6px_-4px] caret-transparent flex h-12 justify-center text-center translate-x-4 translate-y-[-50.0%] w-12 p-0 rounded-full right-0 top-2/4 hover:bg-gray-50">
        <i className="text-gray-600 text-xl box-border caret-transparent block leading-7 font-remixicon before:accent-auto before:box-border before:caret-transparent before:text-gray-600 before:text-xl before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-7 before:list-outside before:list-disc before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-remixicon"></i>
      </button>
    </div>
  );
};
