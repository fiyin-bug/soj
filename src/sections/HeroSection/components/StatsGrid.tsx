export const StatsGrid = () => {
    return (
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
    );
  };
  