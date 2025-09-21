import { FooterBrand } from "@/sections/Footer/components/FooterBrand";
import { FooterColumn } from "@/sections/Footer/components/FooterColumn";

export const FooterContent = () => {
  return (
    <div className="box-border caret-transparent max-w-none w-full mx-auto px-4 py-12 md:max-w-screen-xl">
      <div className="box-border caret-transparent gap-x-8 grid grid-cols-[repeat(1,minmax(0px,1fr))] gap-y-8 md:grid-cols-[repeat(4,minmax(0px,1fr))]">
        <FooterBrand />
        <FooterColumn
          title="Services"
          items={[
            { text: "House Cleaning", hasHover: true },
            { text: "Office Cleaning", hasHover: true },
            { text: "Deep Cleaning", hasHover: true },
            { text: "Move-in/Move-out", hasHover: true },
            { text: "Post-Construction", hasHover: true },
          ]}
        />
        <FooterColumn
          title="Contact Info"
          items={[
            { text: "(555) 123-4567", hasIcon: true },
            { text: "info@sparkleclean.com", hasIcon: true },
            { text: "123 Clean Street, City, ST 12345", hasIcon: true },
            { text: "Mon-Fri: 8AM-6PM", hasIcon: true },
          ]}
        />
        <FooterColumn
          title="Quick Links"
          items={[
            { text: "About Us", hasHover: true },
            { text: "Get Quote", hasHover: true },
            { text: "Privacy Policy", hasHover: true },
            { text: "Terms of Service", hasHover: true },
            {
              text: "Made with Readdy",
              isLink: true,
              href: "https://readdy.ai/?origin=logo",
            },
          ]}
        />
      </div>
      <div className="text-gray-400 box-border caret-transparent text-center border-gray-800 mt-8 pt-8 border-t border-solid">
        <p className="box-border caret-transparent">
          © 2024 SparkleClean. All rights reserved.
        </p>
      </div>
    </div>
  );
};