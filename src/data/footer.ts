
import { publicContacts } from "@/data/publicContacts";
import { IMenuItem, ISocials } from "@/types";

export const trialLink = { text: "14 dagen proberen voor €1", url: "/free-trial" };

export const footerDetails: {
    subheading: string;
    services: IMenuItem[];
    general: IMenuItem[];
    quickLinks: IMenuItem[];
    email: string;
    telephone: string;
    socials: ISocials;
    kvk: string;
    btw: string;
    address: string;
    legalName: string;
} = {
    subheading: "Focus op knippen, wij op de rest. Wij regelen je telefoontjes, planning en marketing, zodat jij kunt doen waar je goed in bent.",
    services: [
        { text: "Chatbot voor Kappers", url: "/chatbot" },
        { text: "Voice AI voor Kappers", url: "/voice-ai" },
        { text: "SEO voor Kappers", url: "/seo" },
        { text: "Social Media voor Kappers", url: "/social-media" },
        { text: "Reviews voor Kappers", url: "/reviews" },
        { text: "Review Pakket", url: "/review-pakket" },
        { text: "CRM voor Kappers", url: "/crm" },
        { text: "Automatisering voor Kappers", url: "/automatisering" },
    ],
    general: [
        { text: "Tarieven", url: "/tarieven" },
        { text: "Gratis Scan", url: "/gratis-scan" },
        trialLink,
        { text: "Gratis Website", url: "/gratis-website" },
        { text: "Blog", url: "/blog" },
    ],
    quickLinks: [
        { text: "Chatbot voor Kappers", url: "/chatbot" },
        { text: "Voice AI voor Kappers", url: "/voice-ai" },
        { text: "SEO voor Kappers", url: "/seo" },
        { text: "Social Media voor Kappers", url: "/social-media" },
        { text: "Reviews voor Kappers", url: "/reviews" },
        { text: "Review Pakket", url: "/review-pakket" },
        { text: "CRM voor Kappers", url: "/crm" },
        { text: "Automatisering voor Kappers", url: "/automatisering" },
        { text: "Tarieven", url: "/tarieven" },
        { text: "Gratis Scan", url: "/gratis-scan" },
        { text: "Gratis Website", url: "/gratis-website" },
        { text: "Blog", url: "/blog" },
    ],
    email: publicContacts.primary.email,
    telephone: '+31612345678',
    socials: {
        youtube: 'https://www.youtube.com/@DIGITAL.STUDIOLEE',
    },
    kvk: '98933353',
    btw: 'NL005362803B09',
    address: 'De Donge 9, 3448CJ, Woerden',
    legalName: 'DigitalStudioLee'
}
