export type FooterColumnProps = {
    title: string;
    items: Array<{
      text: string;
      hasIcon?: boolean;
      isLink?: boolean;
      href?: string;
      hasHover?: boolean;
    }>;
  };
  
  export const FooterColumn = (props: FooterColumnProps) => {
    return (
      <div className="box-border caret-transparent">
        <h3 className="text-lg font-semibold box-border caret-transparent leading-7 mb-4">
          {props.title}
        </h3>
        <ul className="text-gray-300 box-border caret-transparent list-none pl-0">
          {props.items.map((item, index) => (
            <li
              key={index}
              className={`box-border caret-transparent text-left ${index > 0 ? "mt-2" : ""} ${item.hasIcon ? "items-center flex" : ""} ${item.hasHover ? "hover:text-white" : ""}`}
            >
              {item.hasIcon && (
                <i className="box-border caret-transparent block mr-3 font-remixicon before:accent-auto before:box-border before:caret-transparent before:text-gray-300 before:text-base before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-6 before:list-outside before:list-none before:text-left before:indent-[0px] before:normal-case before:visible before:border-separate before:font-remixicon"></i>
              )}
              {item.isLink ? (
                <a
                  href={item.href}
                  className="box-border caret-transparent hover:text-white"
                >
                  {item.text}
                </a>
              ) : (
                item.text
              )}
            </li>
          ))}
        </ul>
      </div>
    );
  };
  