import { site } from "@data/site";

/** schema.org Person node describing the site owner. */
export const personSchema = (siteUrl: URL | undefined) => ({
    "@type": "Person",
    name: site.fullName,
    alternateName: site.shortName,
    jobTitle: site.role,
    url: siteUrl?.toString() ?? site.url,
    image: new URL(site.avatar, siteUrl ?? site.url).toString(),
    email: `mailto:${site.links.email}`,
    address: {
        "@type": "PostalAddress",
        addressLocality: "Karachi",
        addressCountry: "PK"
    },
    worksFor: {
        "@type": "Organization",
        name: site.organization.name,
        url: site.organization.url
    },
    affiliation: {
        "@type": "CollegeOrUniversity",
        name: site.university.name,
        url: site.university.url
    },
    alumniOf: [
        {
            "@type": "CollegeOrUniversity",
            name: site.university.name,
            url: site.university.url
        },
        {
            "@type": "EducationalOrganization",
            name: "Aligarh Institute of Technology"
        }
    ],
    knowsAbout: site.knowsAbout,
    knowsLanguage: ["ur", "en"],
    sameAs: [
        site.links.github,
        site.links.huggingFace,
        site.links.linkedin,
        site.links.x,
        site.links.kaggle
    ]
});
