import { HeroContent } from "@/sections/HeroSection/components/HeroContent";

export const HeroSection = () => {
  return (
    <section id="home" className="relative items-center bg-[url('https://readdy.ai/api/search-image?query=Modern%20bright%20spacious%20living%20room%20with%20professional%20cleaning%20equipment%2C%20sparkling%20clean%20surfaces%2C%20sunlight%20streaming%20through%20large%20windows%2C%20fresh%20and%20pristine%20interior%2C%20minimalist%20clean%20aesthetic%2C%20professional%20cleaning%20service%20atmosphere%2C%20bright%20white%20and%20blue%20color%20scheme&width=1920&height=1080&seq=hero1&orientation=landscape')] bg-size-[cover,cover] box-border caret-transparent flex min-h-[600px] md:min-h-[1000px] bg-[position:50%,50%_50%,50%]">
      <div className="box-border caret-transparent max-w-none w-full mx-auto px-4 md:max-w-screen-xl">
        <HeroContent />
      </div>
    </section>
  );
};
