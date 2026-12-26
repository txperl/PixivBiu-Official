// The home page as schema.org data (JSON-LD): the site, the app, its author and the questions.
// Every value comes from project.ts, locales.ts or the page's own copy.
import { faq, features } from "../data/facts";
import { LINKS, PROJECT } from "../data/project";
import { LOCALES, type Locale } from "../i18n/locales";
import { m } from "../paraglide/messages.js";

interface Page {
    locale: Locale;
    // Absolute: the site's root, this page, and its share image.
    site: string;
    url: string;
    image: string;
}

export function structuredData({ locale, site, url, image }: Page) {
    const L = { locale };
    const id = (name: string) => `${site}#${name}`;
    return {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "WebSite",
                "@id": id("website"),
                name: "PixivBiu",
                url: site,
                inLanguage: locale,
                publisher: { "@id": id("author") },
            },
            {
                "@type": "SoftwareApplication",
                "@id": id("app"),
                name: "PixivBiu",
                description: m.meta_description({}, L),
                url,
                image,
                screenshot: image,
                applicationCategory: "MultimediaApplication",
                operatingSystem: "macOS, Windows, Linux",
                softwareVersion: PROJECT.version.replace(/^v/, ""),
                dateModified: PROJECT.released,
                releaseNotes: LINKS.notes,
                downloadUrl: LINKS.latest,
                license: `https://spdx.org/licenses/${PROJECT.license}.html`,
                isAccessibleForFree: true,
                offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
                featureList: features(locale).map(([title]) => title),
                // The App's interface languages, which are the site's; the page's own is on the site and the FAQ.
                inLanguage: LOCALES.map((l) => l.code),
                author: { "@id": id("author") },
                sameAs: [LINKS.repo],
            },
            {
                "@type": "Person",
                "@id": id("author"),
                name: PROJECT.author,
                url: LINKS.author,
            },
            {
                "@type": "FAQPage",
                "@id": `${url}#faq`,
                inLanguage: locale,
                mainEntity: faq(locale).map(([q, a]) => ({
                    "@type": "Question",
                    name: q,
                    acceptedAnswer: { "@type": "Answer", text: a },
                })),
            },
        ],
    };
}

// For a <script type="application/ld+json">: nothing in the text can close the element.
export const jsonLd = (data: unknown) => JSON.stringify(data).replaceAll("<", "\\u003c");
