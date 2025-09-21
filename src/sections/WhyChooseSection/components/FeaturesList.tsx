export const FeaturesList = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-start">
        <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mr-4 flex-shrink-0">
          <i className="ri-shield-check-line text-blue-600 text-2xl"></i>
        </div>
        <div>
          <h3 className="text-gray-800 text-xl font-semibold mb-2">
            Fully Insured & Bonded
          </h3>
          <p className="text-gray-600">
            Your peace of mind is our priority. We're fully licensed,
            insured, and bonded for your protection.
          </p>
        </div>
      </div>

      <div className="flex items-start">
        <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mr-4 flex-shrink-0">
          <i className="ri-leaf-line text-green-600 text-2xl"></i>
        </div>
        <div>
          <h3 className="text-gray-800 text-xl font-semibold mb-2">
            Eco-Friendly Products
          </h3>
          <p className="text-gray-600">
            We use only safe, non-toxic cleaning products that are gentle on
            your family and pets.
          </p>
        </div>
      </div>

      <div className="flex items-start">
        <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-full mr-4 flex-shrink-0">
          <i className="ri-time-line text-purple-600 text-2xl"></i>
        </div>
        <div>
          <h3 className="text-gray-800 text-xl font-semibold mb-2">
            Flexible Scheduling
          </h3>
          <p className="text-gray-600">
            Weekly, bi-weekly, monthly, or one-time cleaning. We work around
            your schedule.
          </p>
        </div>
      </div>

      <div className="flex items-start">
        <div className="flex items-center justify-center w-12 h-12 bg-orange-100 rounded-full mr-4 flex-shrink-0">
          <i className="ri-home-gear-line text-orange-600 text-2xl"></i>
        </div>
        <div>
          <h3 className="text-gray-800 text-xl font-semibold mb-2">
            Residential Cleaning
          </h3>
          <p className="text-gray-600">
            Comprehensive home cleaning services including deep cleaning,
            regular maintenance, and specialized care for your living spaces.
          </p>
        </div>
      </div>

      <div className="flex items-start">
        <div className="flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-full mr-4 flex-shrink-0">
          <i className="ri-building-line text-indigo-600 text-2xl"></i>
        </div>
        <div>
          <h3 className="text-gray-800 text-xl font-semibold mb-2">
            Commercial Cleaning
          </h3>
          <p className="text-gray-600">
            Professional office and commercial space cleaning with minimal
            disruption to your business operations.
          </p>
        </div>
      </div>
    </div>
  );
};
