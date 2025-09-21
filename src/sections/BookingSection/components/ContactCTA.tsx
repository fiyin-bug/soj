export const ContactCTA = () => {
    return (
      <div className="box-border caret-transparent text-center mt-12">
        <p className="text-gray-600 box-border caret-transparent mb-4">
          Need immediate assistance? Call us now!
        </p>
        <div className="items-center box-border caret-transparent gap-x-4 flex flex-col justify-center gap-y-4 md:flex-row">
          <div className="text-blue-600 text-lg font-semibold items-center box-border caret-transparent flex leading-7">
            <i className="box-border caret-transparent block mr-2 font-remixicon before:accent-auto before:box-border before:caret-transparent before:text-blue-600 before:text-lg before:not-italic before:normal-nums before:font-semibold before:tracking-[normal] before:leading-7 before:list-outside before:list-disc before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-remixicon"></i>
            (555) 123-4567
          </div>
          <div className="text-gray-600 items-center box-border caret-transparent flex">
            <i className="box-border caret-transparent block mr-2 font-remixicon before:accent-auto before:box-border before:caret-transparent before:text-gray-600 before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-disc before:text-center before:indent-[0px] before:normal-case before:visible before:border-separate before:font-remixicon"></i>
            Available Mon-Fri 8AM-6PM
          </div>
        </div>
      </div>
    );
  };
  