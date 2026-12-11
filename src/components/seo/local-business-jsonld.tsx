import { JsonLd } from "@/components/seo/json-ld";
import { SITE } from "@/lib/content/site";
import { getAgent } from "@/lib/data/agent";

export async function LocalBusinessJsonLd() {
  const agent = await getAgent();
  const agencyId = `${SITE.url}/#agency`;

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "RealEstateAgent",
            "@id": agencyId,
            name: SITE.name,
            description: SITE.description,
            url: SITE.url,
            image: `${SITE.url}/image/logo-icon.png`,
            logo: { "@type": "ImageObject", url: `${SITE.url}/image/logo-icon.png` },
            // Strip spaces/dashes/parens only; adding the +56 prefix would need a validated country format.
            telephone: agent.phone.replace(/[\s\-().]/g, "") || undefined,
            email: agent.email,
            knowsLanguage: SITE.locale,
            sameAs: [...new Set([SITE.googleBusinessUrl, SITE.facebookUrl, ...agent.socials.map((social) => social.url)])],
            founder: {
              "@type": "Person",
              "@id": `${SITE.url}/nosotros#person`,
              name: agent.name,
              jobTitle: agent.role || undefined,
              image: agent.photoUrl || undefined,
              url: `${SITE.url}/nosotros`,
            },
            areaServed: (agent.coverageZones.length ? agent.coverageZones : ["Santiago", "Chile"]).map(
              (name) => ({ "@type": "AdministrativeArea", name }),
            ),
            address: {
              "@type": "PostalAddress",
              addressLocality: "Santiago",
              addressRegion: "Región Metropolitana",
              addressCountry: "CL",
            },
          },
          {
            "@type": "WebSite",
            "@id": `${SITE.url}/#website`,
            url: SITE.url,
            name: SITE.name,
            alternateName: ["TranHaus"],
            inLanguage: SITE.locale,
            publisher: { "@id": agencyId },
          },
        ],
      }}
    />
  );
}
