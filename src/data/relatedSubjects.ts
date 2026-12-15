// Northstar own-site template: the subjects the related articles stay within (src/components/ArticleRelated.tsx).
// Written by clusters/seo/own_sites.py related-articles from clusters/seo/own-sites/related-subjects/kapperai.json;
// change that file and run the command again, never this one.
export interface RelatedSubjects {
    subjects: Record<string, { about?: string; label?: string; clusters?: string[]; articles?: string[]; offered?: string[]; except?: string[] }>;
    noCard?: string[];
    apart?: Record<string, string[]>;
}

export const relatedSubjects: RelatedSubjects = {
    "subjects": {
        "sociale-kanalen": {
            "label": "sociale kanalen voor je kapsalon",
            "articles": [
                "facebook-lokale-kapsalon-2026-nog-zinvol",
                "social-media-kappers-instagram",
                "tiktok-voor-kappers-eerste-video",
                "instagram-reels-kapper-meer-boekingen",
                "instagram-als-kapper-content-ideeen",
                "instagram-contentkalender-kapsalon"
            ]
        },
        "online-boeken": {
            "label": "online boeken in je kapsalon",
            "articles": [
                "online-boeken-kapper",
                "online-afspraak-maken-kapper-boekingsflow-fricties",
                "kappers-boekings-conversie-verbeteren",
                "kapperswebsite-bezoeker-tot-boeking",
                "online-boekingssysteem-kapper-4-opties-vergeleken",
                "same-day-boeking-kapsalon",
                "chatbot-koppelen-salonsoftware-agenda",
                "chatbot-vs-faq-pagina-kapper-boekingen"
            ],
            "offered": [
                "kapsalon-website-snelheid-laadtijd-boekingen"
            ]
        },
        "afspraken-en-no-shows": {
            "label": "afspraakherinneringen en no-shows",
            "articles": [
                "afspraakherinneringen-kapsalon-templates",
                "afspraakherinneringen-voor-kappers-automatiseren",
                "whatsapp-herinneringen-chatbot-combineren",
                "no-shows-voorkomen-kapsalon",
                "no-shows-kosten-kapsalon-per-jaar",
                "no-show-kosten-kapsalon",
                "aanbetaling-kapsalon-deposit-no-shows"
            ]
        },
        "kassa-en-betalingen": {
            "label": "kassa en betalingen",
            "articles": [
                "kassasysteem-kapsalon-pin-btw-dagafsluiting",
                "boekhouding-kapsalon-automatiseren-facturen-payout"
            ],
            "offered": [
                "aanbetaling-kapsalon-deposit-no-shows"
            ]
        }
    },
    "noCard": [],
    "apart": {}
};
