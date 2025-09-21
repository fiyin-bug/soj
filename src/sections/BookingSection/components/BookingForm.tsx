export const BookingForm = () => {
    return (
      <form className="box-border caret-transparent">
        <div className="box-border caret-transparent gap-x-6 grid grid-cols-[repeat(1,minmax(0px,1fr))] gap-y-6 md:grid-cols-[repeat(2,minmax(0px,1fr))]">
          <div className="box-border caret-transparent">
            <label className="text-gray-700 text-sm font-medium box-border caret-transparent block leading-5 mb-2">
              Full Name *
            </label>
            <input
              placeholder="Enter your full name"
              type="text"
              value=""
              name="name"
              className="text-sm box-border caret-transparent leading-5 w-full border border-gray-300 px-4 py-3 rounded-lg border-solid"
            />
          </div>
          <div className="box-border caret-transparent">
            <label className="text-gray-700 text-sm font-medium box-border caret-transparent block leading-5 mb-2">
              Email Address *
            </label>
            <input
              placeholder="Enter your email"
              type="email"
              value=""
              name="email"
              className="text-sm box-border caret-transparent leading-5 w-full border border-gray-300 px-4 py-3 rounded-lg border-solid"
            />
          </div>
          <div className="box-border caret-transparent">
            <label className="text-gray-700 text-sm font-medium box-border caret-transparent block leading-5 mb-2">
              Phone Number *
            </label>
            <input
              placeholder="(555) 123-4567"
              type="tel"
              value=""
              name="phone"
              className="text-sm box-border caret-transparent leading-5 w-full border border-gray-300 px-4 py-3 rounded-lg border-solid"
            />
          </div>
          <div className="box-border caret-transparent">
            <label className="text-gray-700 text-sm font-medium box-border caret-transparent block leading-5 mb-2">
              Service Type *
            </label>
            <div className="relative box-border caret-transparent">
              <select
                name="service"
                className="text-sm bg-zinc-100 caret-transparent leading-5 w-full border-gray-300 pl-4 pr-8 py-3 rounded-lg"
              >
                <option
                  value=""
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  Select a service
                </option>
                <option
                  value="residential"
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  Residential Cleaning
                </option>
                <option
                  value="commercial"
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  Commercial Cleaning
                </option>
                <option
                  value="deep"
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  Deep Cleaning
                </option>
                <option
                  value="post-construction"
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  Post-Construction
                </option>
                <option
                  value="move-in-out"
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  Move-in/Move-out
                </option>
                <option
                  value="regular"
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  Regular Maintenance
                </option>
              </select>
              <i className="absolute text-gray-400 box-border caret-transparent block translate-y-[-50.0%] right-3 top-2/4 font-remixicon before:accent-auto before:box-border before:caret-transparent before:text-gray-400 before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-remixicon"></i>
            </div>
          </div>
          <div className="box-border caret-transparent">
            <label className="text-gray-700 text-sm font-medium box-border caret-transparent block leading-5 mb-2">
              Property Type
            </label>
            <div className="relative box-border caret-transparent">
              <select
                name="propertyType"
                className="text-sm bg-zinc-100 caret-transparent leading-5 w-full border-gray-300 pl-4 pr-8 py-3 rounded-lg"
              >
                <option
                  value=""
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  Select property type
                </option>
                <option
                  value="apartment"
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  Apartment
                </option>
                <option
                  value="house"
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  House
                </option>
                <option
                  value="condo"
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  Condo
                </option>
                <option
                  value="office"
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  Office
                </option>
                <option
                  value="retail"
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  Retail Space
                </option>
                <option
                  value="other"
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  Other
                </option>
              </select>
              <i className="absolute text-gray-400 box-border caret-transparent block translate-y-[-50.0%] right-3 top-2/4 font-remixicon before:accent-auto before:box-border before:caret-transparent before:text-gray-400 before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-remixicon"></i>
            </div>
          </div>
          <div className="box-border caret-transparent">
            <label className="text-gray-700 text-sm font-medium box-border caret-transparent block leading-5 mb-2">
              Number of Bedrooms
            </label>
            <div className="relative box-border caret-transparent">
              <select
                name="bedrooms"
                className="text-sm bg-zinc-100 caret-transparent leading-5 w-full border-gray-300 pl-4 pr-8 py-3 rounded-lg"
              >
                <option
                  value=""
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  Select bedrooms
                </option>
                <option
                  value="1"
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  1 Bedroom
                </option>
                <option
                  value="2"
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  2 Bedrooms
                </option>
                <option
                  value="3"
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  3 Bedrooms
                </option>
                <option
                  value="4"
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  4 Bedrooms
                </option>
                <option
                  value="5+"
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  5+ Bedrooms
                </option>
              </select>
              <i className="absolute text-gray-400 box-border caret-transparent block translate-y-[-50.0%] right-3 top-2/4 font-remixicon before:accent-auto before:box-border before:caret-transparent before:text-gray-400 before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-remixicon"></i>
            </div>
          </div>
          <div className="box-border caret-transparent">
            <label className="text-gray-700 text-sm font-medium box-border caret-transparent block leading-5 mb-2">
              Number of Bathrooms
            </label>
            <div className="relative box-border caret-transparent">
              <select
                name="bathrooms"
                className="text-sm bg-zinc-100 caret-transparent leading-5 w-full border-gray-300 pl-4 pr-8 py-3 rounded-lg"
              >
                <option
                  value=""
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  Select bathrooms
                </option>
                <option
                  value="1"
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  1 Bathroom
                </option>
                <option
                  value="2"
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  2 Bathrooms
                </option>
                <option
                  value="3"
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  3 Bathrooms
                </option>
                <option
                  value="4"
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  4 Bathrooms
                </option>
                <option
                  value="5+"
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  5+ Bathrooms
                </option>
              </select>
              <i className="absolute text-gray-400 box-border caret-transparent block translate-y-[-50.0%] right-3 top-2/4 font-remixicon before:accent-auto before:box-border before:caret-transparent before:text-gray-400 before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-remixicon"></i>
            </div>
          </div>
          <div className="box-border caret-transparent">
            <label className="text-gray-700 text-sm font-medium box-border caret-transparent block leading-5 mb-2">
              Square Footage (approx.)
            </label>
            <input
              placeholder="e.g., 1200 sq ft"
              type="text"
              value=""
              name="squareFootage"
              className="text-sm box-border caret-transparent leading-5 w-full border border-gray-300 px-4 py-3 rounded-lg border-solid"
            />
          </div>
          <div className="box-border caret-transparent">
            <label className="text-gray-700 text-sm font-medium box-border caret-transparent block leading-5 mb-2">
              Cleaning Frequency
            </label>
            <div className="relative box-border caret-transparent">
              <select
                name="frequency"
                className="text-sm bg-zinc-100 caret-transparent leading-5 w-full border-gray-300 pl-4 pr-8 py-3 rounded-lg"
              >
                <option
                  value=""
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  Select frequency
                </option>
                <option
                  value="one-time"
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  One-time
                </option>
                <option
                  value="weekly"
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  Weekly
                </option>
                <option
                  value="bi-weekly"
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  Bi-weekly
                </option>
                <option
                  value="monthly"
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  Monthly
                </option>
              </select>
              <i className="absolute text-gray-400 box-border caret-transparent block translate-y-[-50.0%] right-3 top-2/4 font-remixicon before:accent-auto before:box-border before:caret-transparent before:text-gray-400 before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-remixicon"></i>
            </div>
          </div>
          <div className="box-border caret-transparent">
            <label className="text-gray-700 text-sm font-medium box-border caret-transparent block leading-5 mb-2">
              Preferred Date
            </label>
            <input
              type="date"
              value=""
              name="preferredDate"
              className="text-sm box-border caret-transparent leading-5 w-full border border-gray-300 px-4 py-3 rounded-lg border-solid"
            />
          </div>
          <div className="box-border caret-transparent">
            <label className="text-gray-700 text-sm font-medium box-border caret-transparent block leading-5 mb-2">
              Preferred Time
            </label>
            <div className="relative box-border caret-transparent">
              <select
                name="preferredTime"
                className="text-sm bg-zinc-100 caret-transparent leading-5 w-full border-gray-300 pl-4 pr-8 py-3 rounded-lg"
              >
                <option
                  value=""
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  Select time
                </option>
                <option
                  value="morning"
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  Morning (8AM - 12PM)
                </option>
                <option
                  value="afternoon"
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  Afternoon (12PM - 5PM)
                </option>
                <option
                  value="evening"
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  Evening (5PM - 8PM)
                </option>
                <option
                  value="flexible"
                  className="items-center box-border caret-transparent gap-x-[7px] min-h-6 min-w-6 gap-y-[7px]"
                >
                  Flexible
                </option>
              </select>
              <i className="absolute text-gray-400 box-border caret-transparent block translate-y-[-50.0%] right-3 top-2/4 font-remixicon before:accent-auto before:box-border before:caret-transparent before:text-gray-400 before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-remixicon"></i>
            </div>
          </div>
        </div>
        <div className="box-border caret-transparent mt-6">
          <label className="text-gray-700 text-sm font-medium box-border caret-transparent block leading-5 mb-2">
            Special Requests or Additional Information
          </label>
          <textarea
            name="specialRequests"
            placeholder="Please describe any specific cleaning needs, access instructions, pets, or other important details..."
            className="text-sm box-border caret-transparent leading-5 w-full border-gray-300 px-4 py-3 rounded-lg"
          ></textarea>
          <div className="text-gray-500 text-sm box-border caret-transparent leading-5 text-right mt-1">
            0/500 characters
          </div>
        </div>
        <div className="box-border caret-transparent mt-8">
          <button
            type="submit"
            className="text-white text-lg font-medium items-center bg-blue-600 shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.1)_0px_10px_15px_-3px,rgba(0,0,0,0.1)_0px_4px_6px_-4px] caret-transparent flex justify-center leading-7 text-center text-nowrap w-full px-8 py-4 rounded-lg md:w-auto hover:bg-blue-700 hover:shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.1)_0px_20px_25px_-5px,rgba(0,0,0,0.1)_0px_8px_10px_-6px]"
          >
            <i className="box-border caret-transparent block text-nowrap mr-2 font-remixicon before:accent-auto before:box-border before:caret-transparent before:text-white before:text-lg before:not-italic before:normal-nums before:font-medium before:tracking-[normal] before:leading-7 before:list-outside before:list-disc before:text-center before:indent-[0px] before:normal-case before:text-nowrap before:visible before:border-separate before:font-remixicon"></i>
            Get Free Quote
          </button>
        </div>
      </form>
    );
  };
  