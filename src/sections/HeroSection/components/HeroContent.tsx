export const HeroContent = () => {
    return (
      <div className="text-white box-border caret-transparent max-w-2xl">
        <h1 className="text-5xl font-bold box-border caret-transparent leading-[60px] mb-6 md:text-6xl">
          Professional Cleaning
          <span className="text-grey-400 text-5xl box-border caret-transparent block md:text-6xl">
            That Sparkles
          </span>
        </h1>
        <p className="text-blue-200 text-xl box-border caret-transparent leading-7 mb-8">
          Transform your space with our expert cleaning services. We bring the
          shine back to your home or office with eco-friendly products and
          attention to detail.
        </p>
        <div className="box-border caret-transparent gap-x-4 flex flex-col gap-y-4 md:flex-row">
          <button
            type="button"
            className="text-lg font-medium items-center bg-blue-600 shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.1)_0px_10px_15px_-3px,rgba(0,0,0,0.1)_0px_4px_6px_-4px] caret-transparent flex justify-center leading-7 text-center text-nowrap px-8 py-4 rounded-lg hover:bg-blue-700 hover:shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.1)_0px_20px_25px_-5px,rgba(0,0,0,0.1)_0px_8px_10px_-6px]"
          >
            <i className="box-border caret-transparent block text-nowrap mr-2 font-remixicon before:accent-auto before:box-border before:caret-transparent before:text-white before:text-lg before:not-italic before:normal-nums before:font-medium before:tracking-[normal] before:leading-7 before:list-outside before:list-disc before:text-center before:indent-[0px] before:normal-case before:text-nowrap before:visible before:border-separate before:font-remixicon"></i>
            Book Cleaning Now
          </button>
          <button
            type="button"
            className="text-lg font-medium items-center bg-transparent caret-transparent flex justify-center leading-7 text-center text-nowrap px-8 py-4 rounded-lg border-solid border-white hover:bg-white"
          >
            <i className="box-border caret-transparent block text-nowrap mr-2 font-remixicon before:accent-auto before:box-border before:caret-transparent before:text-white before:text-lg before:not-italic before:normal-nums before:font-medium before:tracking-[normal] before:leading-7 before:list-outside before:list-disc before:text-center before:indent-[0px] before:normal-case before:text-nowrap before:visible before:border-separate before:font-remixicon"></i>
            Call (555) 123-4567
          </button>
        </div>
        <div className="box-border caret-transparent gap-x-8 grid grid-cols-[repeat(3,minmax(0px,1fr))] gap-y-8 text-center mt-12">
          <div className="box-border caret-transparent">
            <div className="text-blue-400 text-3xl font-bold box-border caret-transparent leading-9">
              500+
            </div>
            <div className="text-gray-300 text-sm box-border caret-transparent leading-5">
              Happy Customers
            </div>
          </div>
          <div className="box-border caret-transparent">
            <div className="text-blue-400 text-3xl font-bold box-border caret-transparent leading-9">
              5★
            </div>
            <div className="text-gray-300 text-sm box-border caret-transparent leading-5">
              Average Rating
            </div>
          </div>
          <div className="box-border caret-transparent">
            <div className="text-blue-400 text-3xl font-bold box-border caret-transparent leading-9">
              3
            </div>
            <div className="text-gray-300 text-sm box-border caret-transparent leading-5">
              Years Experience
            </div>
          </div>
        </div>
      </div>
    );
  };
  