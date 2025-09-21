import { FilterButtons } from "@/sections/GallerySection/components/FilterButtons";
import { FeaturedGallery } from "@/sections/GallerySection/components/FeaturedGallery";
import { GalleryThumbnails } from "@/sections/GallerySection/components/GalleryThumbnails";
import { CallToAction } from "@/sections/GallerySection/components/CallToAction";

export const GallerySection = () => {
  return (
    <section id="gallery">
      <FilterButtons />
      <FeaturedGallery />
      <GalleryThumbnails />
      <CallToAction />
    </section>
  );
};
