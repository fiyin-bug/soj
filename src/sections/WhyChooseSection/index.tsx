import { FeaturesList } from "@/sections/WhyChooseSection/components/FeaturesList";
import { GuaranteeImage } from "@/sections/WhyChooseSection/components/GuaranteeImage";

export const WhyChooseSection = () => {
  return (
    <section className="bg-gray-50 box-border caret-transparent py-20">
      <div className="box-border caret-transparent max-w-none w-full mx-auto px-4 md:max-w-screen-xl">
        <div className="items-center box-border caret-transparent gap-x-12 grid grid-cols-[repeat(1,minmax(0px,1fr))] gap-y-12 md:grid-cols-[repeat(2,minmax(0px,1fr))]">
          <div className="box-border caret-transparent">
            <h2 className="text-gray-800 text-4xl font-bold box-border caret-transparent leading-10 mb-6">
              Why Choose SparkleClean?
            </h2>
            <p className="text-gray-600 text-lg box-border caret-transparent leading-7 mb-8">
              We&#39;re not just another cleaning service. We&#39;re your
              trusted partners in creating spotless, healthy environments that
              you&#39;ll love coming home to or working in.
            </p>
            <FeaturesList />
          </div>
          <GuaranteeImage />
        </div>
      </div>
    </section>
  );
};
