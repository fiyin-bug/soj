import { TestimonialCarousel } from "@/sections/TestimonialsSection/components/TestimonialCarousel";
import { CarouselControls } from "@/sections/TestimonialsSection/components/CarouselControls";

export const TestimonialsSection = () => {
  return (
    <section className="bg-gray-50 box-border caret-transparent py-20">
      <div className="box-border caret-transparent max-w-none w-full mx-auto px-4 md:max-w-screen-xl">
        <div className="box-border caret-transparent text-center mb-16">
          <h2 className="text-gray-800 text-4xl font-bold box-border caret-transparent leading-10 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-gray-600 text-xl box-border caret-transparent leading-7">
            Don&#39;t just take our word for it - hear from our satisfied
            customers
          </p>
        </div>
        <TestimonialCarousel />
        <CarouselControls variant="dual" />
      </div>
    </section>
  );
};