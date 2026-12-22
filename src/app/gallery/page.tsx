import GalleryView from "@/components/gallery/GalleryView";
import { baseURL, person } from "@/resources";
import { getGallery, getTenantBySlug } from "@/utils/payload";
import { Flex, Meta, Schema } from "@once-ui-system/core";

export async function generateMetadata() {
  const tenant = await getTenantBySlug();
  return Meta.generate({
    title: tenant?.name + " | Gallery",
    description: `Selected photographs and visual notes by ${tenant?.name || person.name}.`,
    baseURL: baseURL,
    image: "/images/og/preview.png",
    path: "/gallery",
  });
}

export default async function Gallery() {
  const tenant = await getTenantBySlug();
  const galleries = await getGallery();
  return (
    <Flex maxWidth="l">
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={tenant?.name + " | Gallery"}
        description={`Selected photographs and visual notes by ${tenant?.name || person.name}.`}
        path="/gallery"
        image="/images/og/preview.png"
        author={{
          name: person.name,
          url: `${baseURL}/gallery`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <GalleryView galleries={galleries} />
    </Flex>
  );
}
