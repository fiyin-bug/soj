export const CallToAction = () => {
    return (
      <div className="box-border caret-transparent text-center mt-16">
        <div className="text-white bg-blue-600 box-border caret-transparent max-w-4xl mx-auto p-8 rounded-xl">
          <h3 className="text-2xl font-bold box-border caret-transparent leading-8 mb-4">
            Ready for Your Own Transformation?
          </h3>
          <p className="text-blue-100 text-lg box-border caret-transparent leading-7 mb-6">
            Join hundreds of satisfied customers who have experienced our
            professional cleaning services.
          </p>
          <div className="items-center box-border caret-transparent gap-x-4 flex flex-col justify-center gap-y-4 md:flex-row">
            <button className="text-blue-600 font-semibold bg-white caret-transparent block text-nowrap px-8 py-3 rounded-lg hover:bg-blue-50">
              <i className="box-border caret-transparent text-nowrap mr-2 font-remixicon before:accent-auto before:box-border before:caret-transparent before:text-blue-600 before:text-base before:not-italic before:normal-nums before:font-semibold before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:text-center before:indent-[0px] before:normal-case before:text-nowrap before:visible before:border-separate before:font-remixicon"></i>
              Book Your Cleaning
            </button>
            <div className="text-blue-100 items-center box-border caret-transparent flex">
              <i className="box-border caret-transparent block mr-2 font-remixicon before:accent-auto before:box-border before:caret-transparent before:text-blue-100 before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-remixicon"></i>
              100% Satisfaction Guaranteed
            </div>
          </div>
        </div>
      </div>
    );
  };