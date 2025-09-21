export const GuaranteeImage = () => {
    return (
      <div className="relative box-border caret-transparent">
        <img
          alt="Professional cleaning team"
          className="shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.1)_0px_20px_25px_-5px,rgba(0,0,0,0.1)_0px_8px_10px_-6px] box-border caret-transparent h-96 max-w-full object-cover w-full rounded-lg"
        />
        <div className="absolute bg-white shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.1)_0px_10px_15px_-3px,rgba(0,0,0,0.1)_0px_4px_6px_-4px] box-border caret-transparent p-6 rounded-lg -left-6 -bottom-6">
          <div className="text-blue-600 text-3xl font-bold box-border caret-transparent leading-9">
            100%
          </div>
          <div className="text-gray-600 text-sm box-border caret-transparent leading-5">
            Satisfaction Guaranteed
          </div>
        </div>
      </div>
    );
  };