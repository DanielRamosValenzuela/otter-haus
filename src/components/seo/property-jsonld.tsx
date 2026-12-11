import { JsonLd } from "@/components/seo/json-ld";
import { SITE } from "@/lib/content/site";
import { getYouTubeId } from "@/lib/utils/youtube";
import type { Property, PropertyType } from "@/lib/types/property";

// Only casa/departamento have a residence type with floorSize/bedrooms; the rest fall back to Place.
const ENTITY_TYPE: Record<PropertyType, string> = {
  casa: "SingleFamilyResidence",
  departamento: "Apartment",
  terreno: "Place",
  parcela: "Place",
  oficina: "Place",
  local: "Place",
};

const sqm = (value: number) => ({ "@type": "QuantitativeValue", value, unitCode: "MTK" });

export function PropertyJsonLd({ property }: { property: Property }) {
  const { location, features, price, operation, status } = property;
  const url = `${SITE.url}/propiedades/${property.slug}`;
  const residential = property.type === "casa" || property.type === "departamento";
  const currency = price.currency === "UF" ? "CLF" : "CLP"; // UF is not ISO 4217; CLF is.
  const videoId = property.videoUrl ? getYouTubeId(property.videoUrl) : null;

  const amenityFeature = [
    ...features.amenities.map((name) => ({ "@type": "LocationFeatureSpecification", name, value: true })),
    ...(features.parkingSpaces > 0
      ? [{ "@type": "LocationFeatureSpecification", name: "Estacionamientos", value: features.parkingSpaces }]
      : []),
  ];

  const additionalProperty = [
    ...(residential ? [] : [{ "@type": "PropertyValue", name: "Superficie construida", value: features.builtAreaM2, unitCode: "MTK" }]),
    ...(features.landAreaM2
      ? [{ "@type": "PropertyValue", name: "Superficie de terreno", value: features.landAreaM2, unitCode: "MTK" }]
      : []),
  ];

  const offer = {
    "@type": "Offer",
    price: price.amount,
    priceCurrency: currency,
    availability:
      status === "disponible"
        ? "https://schema.org/InStock"
        : status === "reservada"
          ? "https://schema.org/LimitedAvailability"
          : operation === "venta"
            ? "https://schema.org/SoldOut"
            : "https://schema.org/Discontinued",
    businessFunction:
      operation === "venta"
        ? "http://purl.org/goodrelations/v1#Sell"
        : "http://purl.org/goodrelations/v1#LeaseOut",
    priceSpecification:
      operation === "arriendo"
        ? { "@type": "UnitPriceSpecification", price: price.amount, priceCurrency: currency, unitCode: "MON" }
        : undefined,
    url,
    seller: { "@id": `${SITE.url}/#agency` },
  };

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "RealEstateListing",
        url,
        name: property.title,
        description: property.description,
        datePosted: property.createdAt,
        dateModified: property.updatedAt,
        inLanguage: SITE.locale,
        // Root opengraph-image is a stable, un-hashed route (app/opengraph-image.tsx, no route group).
        image: property.images.length
          ? property.images.map((image) => image.url)
          : [`${SITE.url}/opengraph-image`],
        primaryImageOfPage: property.images[0]
          ? { "@type": "ImageObject", url: property.images[0].url, caption: property.images[0].alt || undefined }
          : undefined,
        offers: offer,
        mainEntity: {
          "@type": ENTITY_TYPE[property.type],
          name: property.title,
          address: {
            "@type": "PostalAddress",
            addressLocality: location.commune,
            addressRegion: location.city || undefined,
            addressCountry: "CL",
          },
          containedInPlace: { "@type": "AdministrativeArea", name: location.zone },
          geo:
            location.mapsLat != null && location.mapsLng != null
              ? { "@type": "GeoCoordinates", latitude: location.mapsLat, longitude: location.mapsLng }
              : undefined,
          floorSize: residential ? sqm(features.builtAreaM2) : undefined,
          numberOfBedrooms: residential ? features.bedrooms : undefined,
          numberOfBathroomsTotal: residential ? features.bathrooms : undefined,
          amenityFeature: amenityFeature.length ? amenityFeature : undefined,
          additionalProperty: additionalProperty.length ? additionalProperty : undefined,
        },
        video: videoId
          ? {
              "@type": "VideoObject",
              name: `Video de ${property.title}`,
              description: property.description.slice(0, 300) || property.title,
              thumbnailUrl: [`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`],
              embedUrl: `https://www.youtube.com/embed/${videoId}`,
              contentUrl: `https://www.youtube.com/watch?v=${videoId}`,
              // ponytail: uploadDate is approximated by createdAt (Google does not verify it); upgrade by storing videoAddedAt when videoUrl is set.
              uploadDate: property.createdAt,
              inLanguage: SITE.locale,
            }
          : undefined,
      }}
    />
  );
}
