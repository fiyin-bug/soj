export type CarouselControlsProps = {
    variant: string;
  };
  
  export const CarouselControls = (props: CarouselControlsProps) => {
    if (props.variant === "dual") {
      return (
        <div className="box-border caret-transparent flex justify-center mt-8">
          <button className="bg-blue-600 caret-transparent block h-3 text-center w-3 p-0 rounded-full"></button>
          <button className="bg-gray-300 caret-transparent block h-3 text-center w-3 ml-2 p-0 rounded-full"></button>
        </div>
      );
    }
  
    const buttonClass =
      props.variant === "variant1"
        ? "-translate-x-4 left-0"
        : "translate-x-4 right-0";
  
    return (
      <button
        className={`absolute items-center bg-white shadow-[rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0)_0px_0px_0px_0px,rgba(0,0,0,0.1)_0px_10px_15px_-3px,rgba(0,0,0,0.1)_0px_4px_6px_-4px] caret-transparent flex h-12 justify-center text-center translate-y-[-50.0%] w-12 p-0 rounded-full top-2/4 hover:bg-gray-50 ${buttonClass}`}
      >
        <i className="text-gray-600 text-xl box-border caret-transparent block leading-7 font-remixicon before:accent-auto before:box-border before:caret-transparent before:text-gray-600 before:text-xl before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-7 before:list-outside before:list-disc before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-remixicon"></i>
      </button>
    );
  };
  