export type ServiceCardProps = {
    imageAlt: string;
    title: string;
    description: string;
    features: string[];
    price: string;
    buttonText: string;
    icon?: string;
  };
  
  export const ServiceCard = (props: ServiceCardProps) => {
    return (
      <div className="bg-white shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.1)_0px_10px_15px_-3px,rgba(0,0,0,0.1)_0px_4px_6px_-4px] box-border caret-transparent overflow-hidden rounded-xl">
        <div className="relative box-border caret-transparent h-48 overflow-hidden">
          <img
            alt={props.imageAlt}
            className="box-border caret-transparent h-full max-w-full object-cover object-[50%_0%] w-full"
          />
          <div className="absolute items-center bg-blue-600 box-border caret-transparent flex h-10 justify-center w-10 rounded-full left-4 top-6">
            <i className={`text-white text-lg ${props.icon || 'ri-home-line'}`}></i>
          </div>
        </div>
        <div className="box-border caret-transparent p-6">
          <h3 className="text-gray-800 text-xl font-semibold box-border caret-transparent leading-7 mb-2">
            {props.title}
          </h3>
          <p className="text-gray-600 box-border caret-transparent mb-4">
            {props.description}
          </p>
          <ul className="box-border caret-transparent list-none mb-4 pl-0">
            {props.features.map((feature, index) => (
              <li
                key={index}
                className={`text-gray-600 text-sm items-center box-border caret-transparent flex leading-5 text-left ${index > 0 ? "mt-2" : ""}`}
              >
                <i className="ri-check-line text-green-500 text-sm mr-2"></i>
                {feature}
              </li>
            ))}
          </ul>
          <div className="items-center box-border caret-transparent flex justify-between">
            <span className="text-blue-600 text-lg font-bold box-border caret-transparent block leading-7">
              {props.price}
            </span>
            <button
              type="button"
              className="text-white text-sm font-medium items-center bg-blue-600 shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.1)_0px_10px_15px_-3px,rgba(0,0,0,0.1)_0px_4px_6px_-4px] caret-transparent flex justify-center leading-5 text-center text-nowrap px-4 py-2 rounded-lg hover:bg-blue-700 hover:shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.1)_0px_20px_25px_-5px,rgba(0,0,0,0.1)_0px_8px_10px_-6px]"
            >
              {props.buttonText}
            </button>
          </div>
        </div>
      </div>
    );
  };
