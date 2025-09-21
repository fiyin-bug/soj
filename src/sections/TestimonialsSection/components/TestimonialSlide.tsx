export type TestimonialSlideProps = {
    testimonials: Array<{
      name: string;
      imageUrl?: string;
      title: string;
      testimonial: string;
    }>;
  };
  
  export const TestimonialSlide = (props: TestimonialSlideProps) => {
    return (
      <div className="box-border caret-transparent shrink-0 w-full">
        <div className="box-border caret-transparent gap-x-8 grid grid-cols-[repeat(1,minmax(0px,1fr))] gap-y-8 md:grid-cols-[repeat(3,minmax(0px,1fr))]">
          {props.testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.1)_0px_10px_15px_-3px,rgba(0,0,0,0.1)_0px_4px_6px_-4px] box-border caret-transparent p-6 rounded-xl"
            >
              <div className="items-center box-border caret-transparent flex mb-4">
                <img
                  alt={testimonial.name}
                  src={testimonial.imageUrl}
                  className="box-border caret-transparent h-12 max-w-full object-cover w-12 mr-4 rounded-full"
                />
                <div className="box-border caret-transparent">
                  <h4 className="text-gray-800 font-semibold box-border caret-transparent">
                    {testimonial.name}
                  </h4>
                  <p className="text-gray-600 text-sm box-border caret-transparent leading-5">
                    {testimonial.title}
                  </p>
                </div>
              </div>
              <div className="box-border caret-transparent flex mb-4">
                <i className="text-yellow-400 box-border caret-transparent block font-remixicon before:accent-auto before:box-border before:caret-transparent before:text-yellow-400 before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-remixicon"></i>
                <i className="text-yellow-400 box-border caret-transparent block font-remixicon before:accent-auto before:box-border before:caret-transparent before:text-yellow-400 before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-remixicon"></i>
                <i className="text-yellow-400 box-border caret-transparent block font-remixicon before:accent-auto before:box-border before:caret-transparent before:text-yellow-400 before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-remixicon"></i>
                <i className="text-yellow-400 box-border caret-transparent block font-remixicon before:accent-auto before:box-border before:caret-transparent before:text-yellow-400 before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-remixicon"></i>
                <i className="text-yellow-400 box-border caret-transparent block font-remixicon before:accent-auto before:box-border before:caret-transparent before:text-yellow-400 before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-remixicon"></i>
              </div>
              <p className="text-gray-600 italic box-border caret-transparent">
                {testimonial.testimonial}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  };
  