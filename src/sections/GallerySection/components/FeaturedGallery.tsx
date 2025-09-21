export const FeaturedGallery = () => {
    return (
      <div className="box-border caret-transparent max-w-6xl mb-12 mx-auto">
        <div className="bg-white shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.1)_0px_10px_15px_-3px,rgba(0,0,0,0.1)_0px_4px_6px_-4px] box-border caret-transparent overflow-hidden rounded-xl">
          <div className="box-border caret-transparent grid grid-cols-[repeat(1,minmax(0px,1fr))] md:grid-cols-[repeat(2,minmax(0px,1fr))]">
            <div className="relative box-border caret-transparent h-96 md:h-[500px]">
              <div className="absolute box-border caret-transparent inset-0">
                <img
                  alt="Before cleaning"
                  src="https://readdy.ai/api/search-image?query=messy%20dirty%20kitchen%20with%20grease%20stains%20food%20spills%20cluttered%20countertops%20dirty%20appliances%20before%20cleaning%20realistic%20residential%20photography&width=400&height=300&seq=kitchen-before-1&orientation=landscape"
                  className="box-border caret-transparent h-full max-w-full object-cover object-[50%_0%] w-full"
                />
                <div className="absolute box-border caret-transparent left-4 top-4">
                  <span className="text-white font-semibold bg-red-500 box-border caret-transparent px-4 py-2 rounded-full">
                    BEFORE
                  </span>
                </div>
              </div>
            </div>
            <div className="box-border caret-transparent flex flex-col justify-center p-8">
              <div className="box-border caret-transparent mb-6">
                <span className="text-blue-600 text-sm font-medium bg-blue-100 box-border caret-transparent inline-block leading-5 mb-3 px-3 py-1 rounded-full">
                  Kitchen
                </span>
                <h3 className="text-gray-800 text-2xl font-bold box-border caret-transparent leading-8 mb-3">
                  Kitchen Deep Clean
                </h3>
                <p className="text-gray-600 text-lg box-border caret-transparent leading-7">
                  Complete kitchen transformation with degreasing, appliance
                  cleaning, and sanitization
                </p>
              </div>
              <div className="items-center box-border caret-transparent flex justify-center mb-6">
                <div className="bg-gray-100 box-border caret-transparent flex p-1 rounded-full">
                  <button className="text-white font-medium items-center bg-red-500 caret-transparent flex text-center text-nowrap px-6 py-2 rounded-full">
                    <i className="box-border caret-transparent block text-nowrap mr-2 font-remixicon before:accent-auto before:box-border before:caret-transparent before:text-white before:text-base before:not-italic before:normal-nums before:font-medium before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:text-center before:indent-[0px] before:normal-case before:text-nowrap before:visible before:border-separate before:font-remixicon"></i>
                    Before
                  </button>
                  <button className="text-gray-600 font-medium items-center bg-transparent caret-transparent flex text-center text-nowrap px-6 py-2 rounded-full hover:text-green-500">
                    <i className="box-border caret-transparent block text-nowrap mr-2 font-remixicon before:accent-auto before:box-border before:caret-transparent before:text-gray-600 before:text-base before:not-italic before:normal-nums before:font-medium before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:text-center before:indent-[0px] before:normal-case before:text-nowrap before:visible before:border-separate before:font-remixicon"></i>
                    After
                  </button>
                </div>
              </div>
              <div className="box-border caret-transparent gap-x-4 grid grid-cols-[repeat(3,minmax(0px,1fr))] gap-y-4 text-center">
                <div className="box-border caret-transparent">
                  <div className="text-blue-600 text-2xl font-bold box-border caret-transparent leading-8">
                    100%
                  </div>
                  <div className="text-gray-600 text-sm box-border caret-transparent leading-5">
                    Satisfaction
                  </div>
                </div>
                <div className="box-border caret-transparent">
                  <div className="text-green-600 text-2xl font-bold box-border caret-transparent leading-8">
                    2-4hrs
                  </div>
                  <div className="text-gray-600 text-sm box-border caret-transparent leading-5">
                    Completion
                  </div>
                </div>
                <div className="box-border caret-transparent">
                  <div className="text-purple-600 text-2xl font-bold box-border caret-transparent leading-8">
                    Eco
                  </div>
                  <div className="text-gray-600 text-sm box-border caret-transparent leading-5">
                    Products
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };
  