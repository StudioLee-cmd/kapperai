"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import '@/utils/articleLayout.css';
import AiLabel, { aiLabelId } from '@/components/AiLabel';

interface Author {
    name: string;
    image: string;
}

interface PostWithAuthor {
    slug: string;
    title: string;
    excerpt: string;
    date: string;
    image: string;
    aiImage: boolean;
    tags: string[];
    cluster: string;
    author: Author | null;
}

interface ClusterInfo {
    id: string;
    label: string;
    count: number;
}

interface BlogGridProps {
    posts: PostWithAuthor[];
    clusters: ClusterInfo[];
}

const cardHovers: Record<string, string> = {
    "/images/blog/aanbetaling-kapsalon-deposit-no-shows.jpg": "/images/blog/aanbetaling-kapsalon-deposit-no-shows-2.jpg",
    "/images/blog/afspraakherinneringen-kapsalon-templates.jpg": "/images/blog/afspraakherinneringen-kapsalon-templates-2.jpg",
    "/images/blog/afspraakherinneringen-voor-kappers-automatiseren.jpg": "/images/blog/afspraakherinneringen-voor-kappers-automatiseren-2.jpg",
    "/images/blog/ai-chatbot-kapsalon-website-vragen-automatiseren.jpg": "/images/blog/ai-chatbot-kapsalon-website-vragen-automatiseren-2.jpg",
    "/images/blog/ai-telefonist-kapsalon-volle-agenda.jpg": "/images/blog/ai-telefonist-kapsalon-volle-agenda-2.jpg",
    "/images/blog/ai-telefonist-kapsalon-wanneer-loont.jpg": "/images/blog/ai-telefonist-kapsalon-wanneer-loont-2.jpg",
    "/images/blog/ai-telefonist-trainen-kapsalon-hoeveel-data.jpg": "/images/blog/ai-telefonist-trainen-kapsalon-hoeveel-data-2.jpg",
    "/images/blog/ai-telefoniste-voor-kappers.jpg": "/images/blog/ai-telefoniste-voor-kappers-2.jpg",
    "/images/blog/ai-telefoniste-voor-kappers.png": "/images/blog/ai-telefoniste-voor-kappers-2.jpg",
    "/images/blog/automatische-opvolging-kapper-leads.jpg": "/images/blog/automatische-opvolging-kapper-leads-2.jpg",
    "/images/blog/avg-voor-en-na-fotos-kapper-toestemming.jpg": "/images/blog/avg-voor-en-na-fotos-kapper-toestemming-2.jpg",
    "/images/blog/beste-kappersoftware-2026.png": "/images/blog/beste-kappersoftware-2026-2.jpg",
    "/images/blog/boekhouding-kapsalon-automatiseren-facturen-payout.jpg": "/images/blog/boekhouding-kapsalon-automatiseren-facturen-payout-2.jpg",
    "/images/blog/branding-refresh-salon-naam-visuele-identiteit.jpg": "/images/blog/branding-refresh-salon-naam-visuele-identiteit-2.jpg",
    "/images/blog/bridal-trial-run-flow-kapper.jpg": "/images/blog/bridal-trial-run-flow-kapper-2.jpg",
    "/images/blog/btw-tarief-9-procent-kapper-low-tariff-regels-2026.jpg": "/images/blog/btw-tarief-9-procent-kapper-low-tariff-regels-2026-2.jpg",
    "/images/blog/chatbot-koppelen-salonsoftware-agenda.jpg": "/images/blog/chatbot-koppelen-salonsoftware-agenda-2.jpg",
    "/images/blog/chatbot-trainen-kapsalon-data-4-manieren.jpg": "/images/blog/chatbot-trainen-kapsalon-data-4-manieren-2.jpg",
    "/images/blog/chatbot-vs-faq-pagina-kapper-boekingen.jpg": "/images/blog/chatbot-vs-faq-pagina-kapper-boekingen-2.jpg",
    "/images/blog/concurrentieanalyse-kapper-onderscheiden.jpg": "/images/blog/concurrentieanalyse-kapper-onderscheiden-2.jpg",
    "/images/blog/crm-implementatie-kapsalon-roadmap-5-dagen.jpg": "/images/blog/crm-implementatie-kapsalon-roadmap-5-dagen-2.jpg",
    "/images/blog/crm-voor-kappers-klantkaart-stylist-klantbeleving.jpg": "/images/blog/crm-voor-kappers-klantkaart-stylist-klantbeleving-2.jpg",
    "/images/blog/davinci-salonsoftware-vervangen-of-ernaast-zetten.jpg": "/images/blog/davinci-salonsoftware-vervangen-of-ernaast-zetten-2.jpg",
    "/images/blog/eigenaar-website-domein-kapsalon.jpg": "/images/blog/eigenaar-website-domein-kapsalon-2.jpg",
    "/images/blog/elite-salon-app.png": "/images/blog/elite-salon-app-2.jpg",
    "/images/blog/email-marketing-kappers-klantcontact.png": "/images/blog/email-marketing-kappers-klantcontact-2.jpg",
    "/images/blog/extensions-haarwerk-high-ticket-kapper.jpg": "/images/blog/extensions-haarwerk-high-ticket-kapper-2.jpg",
    "/images/blog/facebook-lokale-kapsalon-2026-nog-zinvol.jpg": "/images/blog/facebook-lokale-kapsalon-2026-nog-zinvol-2.jpg",
    "/images/blog/gemiste-telefoontjes-kapper-boekingen.jpg": "/images/blog/gemiste-telefoontjes-kapper-boekingen-2.jpg",
    "/images/blog/google-bedrijfsprofiel-foto-kapper-klanten.jpg": "/images/blog/google-bedrijfsprofiel-foto-kapper-klanten-2.jpg",
    "/images/blog/google-bedrijfsprofiel-kapper-5-onbenutte-features.jpg": "/images/blog/google-bedrijfsprofiel-kapper-5-onbenutte-features-2.jpg",
    "/images/blog/google-bedrijfsprofiel-kapper-optimaliseren.png": "/images/blog/google-bedrijfsprofiel-kapper-optimaliseren-2.jpg",
    "/images/blog/google-posts-kapsalon-contentkalender.jpg": "/images/blog/google-posts-kapsalon-contentkalender-2.jpg",
    "/images/blog/google-qa-kapsalon-verkoopkanaal.jpg": "/images/blog/google-qa-kapsalon-verkoopkanaal-2.jpg",
    "/images/blog/google-reviews-vragen-kapsalon-script.jpg": "/images/blog/google-reviews-vragen-kapsalon-script-2.jpg",
    "/images/blog/hoe-ai-kappers-helpt-slimmer-werken.png": "/images/blog/hoe-ai-kappers-helpt-slimmer-werken-2.jpg",
    "/images/blog/hoe-ai-kappers-helpt.jpg": "/images/blog/hoe-ai-kappers-helpt-2.jpg",
    "/images/blog/hoe-ai-kappers-helpt.png": "/images/blog/hoe-ai-kappers-helpt-2.jpg",
    "/images/blog/hoe-een-kapper-meer-klanten-krijgt-via-google.png": "/images/blog/hoe-een-kapper-meer-klanten-krijgt-via-google-2.jpg",
    "/images/blog/inactieve-klanten-terughalen-kapper-mailflow.jpg": "/images/blog/inactieve-klanten-terughalen-kapper-mailflow-2.jpg",
    "/images/blog/influencer-stylist-samenwerking-lokaal-kapper.jpg": "/images/blog/influencer-stylist-samenwerking-lokaal-kapper-2.jpg",
    "/images/blog/instagram-als-kapper-content-ideeen.jpg": "/images/blog/instagram-als-kapper-content-ideeen-2.jpg",
    "/images/blog/instagram-als-kapper-content-ideeen.png": "/images/blog/instagram-als-kapper-content-ideeen-2.jpg",
    "/images/blog/instagram-contentkalender-kapsalon.jpg": "/images/blog/instagram-contentkalender-kapsalon-2.jpg",
    "/images/blog/instagram-reels-kapper-meer-boekingen.jpg": "/images/blog/instagram-reels-kapper-meer-boekingen-2.jpg",
    "/images/blog/kapper-van-eerste-afspraak-naar-vaste-klant-leadopvolging.jpg": "/images/blog/kapper-van-eerste-afspraak-naar-vaste-klant-leadopvolging-2.jpg",
    "/images/blog/kapper-vindbaar-chatgpt-ai-search.jpg": "/images/blog/kapper-vindbaar-chatgpt-ai-search-2.jpg",
    "/images/blog/kapper-website-laten-maken-wat-je-moet-weten.jpg": "/images/blog/kapper-website-laten-maken-wat-je-moet-weten-2.jpg",
    "/images/blog/kappers-boekings-conversie-verbeteren.jpg": "/images/blog/kappers-boekings-conversie-verbeteren-2.jpg",
    "/images/blog/kappersprijzen-op-website-wel-of-niet.png": "/images/blog/kappersprijzen-op-website-wel-of-niet-2.jpg",
    "/images/blog/kapperswebsite-bezoeker-tot-boeking.png": "/images/blog/kapperswebsite-bezoeker-tot-boeking-2.jpg",
    "/images/blog/kapsalon-24-7-bereikbaar-zonder-personeel.jpg": "/images/blog/kapsalon-24-7-bereikbaar-zonder-personeel-2.jpg",
    "/images/blog/kapsalon-aan-huis-beginnen-checklist.jpg": "/images/blog/kapsalon-aan-huis-beginnen-checklist-2.jpg",
    "/images/blog/kapsalon-automatiseren-tijdbesparing.jpg": "/images/blog/kapsalon-automatiseren-tijdbesparing-2.jpg",
    "/images/blog/kapsalon-chatbot-functies-checklist.jpg": "/images/blog/kapsalon-chatbot-functies-checklist-2.jpg",
    "/images/blog/kapsalon-promoten-gratis-nieuwe-klanten.jpg": "/images/blog/kapsalon-promoten-gratis-nieuwe-klanten-2.jpg",
    "/images/blog/kapsalon-reels-scroll-stoppen-3-seconden.jpg": "/images/blog/kapsalon-reels-scroll-stoppen-3-seconden-2.jpg",
    "/images/blog/kapsalon-software-kiezen-salongrootte.jpg": "/images/blog/kapsalon-software-kiezen-salongrootte-2.jpg",
    "/images/blog/kapsalon-vindbaar-google-tips.jpg": "/images/blog/kapsalon-vindbaar-google-tips-2.jpg",
    "/images/blog/kapsalon-website-diy-bureau-ai-2026-vergelijking.jpg": "/images/blog/kapsalon-website-diy-bureau-ai-2026-vergelijking-2.jpg",
    "/images/blog/kapsalon-website-snelheid-laadtijd-boekingen.jpg": "/images/blog/kapsalon-website-snelheid-laadtijd-boekingen-2.jpg",
    "/images/blog/kassa-software-kapsalon-een-systeem-of-twee.jpg": "/images/blog/kassa-software-kapsalon-een-systeem-of-twee-2.jpg",
    "/images/blog/kassasysteem-kapsalon-pin-btw-dagafsluiting.jpg": "/images/blog/kassasysteem-kapsalon-pin-btw-dagafsluiting-2.jpg",
    "/images/blog/kinderhaar-family-salon-kapper-specialisme.jpg": "/images/blog/kinderhaar-family-salon-kapper-specialisme-2.jpg",
    "/images/blog/klantbeleving-kapsalon-van-boeking-tot-nazorg.png": "/images/blog/klantbeleving-kapsalon-van-boeking-tot-nazorg-2.jpg",
    "/images/blog/klantcommunicatie-kapper.png": "/images/blog/klantcommunicatie-kapper-2.jpg",
    "/images/blog/klantenkaart-kapsalon-punten-retentie-klantcommunicatie.jpg": "/images/blog/klantenkaart-kapsalon-punten-retentie-klantcommunicatie-2.jpg",
    "/images/blog/klantsegmentatie-kapsalon-vip-klanten.jpg": "/images/blog/klantsegmentatie-kapsalon-vip-klanten-2.jpg",
    "/images/blog/klanttevredenheid-meten-kapper.jpg": "/images/blog/klanttevredenheid-meten-kapper-2.jpg",
    "/images/blog/lead-opvolging-kapper-dm-vaste-klant.jpg": "/images/blog/lead-opvolging-kapper-dm-vaste-klant-2.jpg",
    "/images/blog/leadgeneratie-kapper-nieuwe-klanten.png": "/images/blog/leadgeneratie-kapper-nieuwe-klanten-2.jpg",
    "/images/blog/leads-opvolgen-als-kapper.jpg": "/images/blog/leads-opvolgen-als-kapper-2.jpg",
    "/images/blog/leads-opvolgen-kapper-vaste-klant.jpg": "/images/blog/leads-opvolgen-kapper-vaste-klant-2.jpg",
    "/images/blog/live-chat-of-ai-chatbot-kapsalon.jpg": "/images/blog/live-chat-of-ai-chatbot-kapsalon-2.jpg",
    "/images/blog/lokale-landingspagina-kapper-per-stad.jpg": "/images/blog/lokale-landingspagina-kapper-per-stad-2.jpg",
    "/images/blog/lokale-seo-kapper-meer-klanten.jpg": "/images/blog/lokale-seo-kapper-meer-klanten-2.jpg",
    "/images/blog/managed-ai-vs-agency.jpg": "/images/blog/managed-ai-vs-agency-2.jpg",
    "/images/blog/managed-ai-vs-agency.png": "/images/blog/managed-ai-vs-agency-2.jpg",
    "/images/blog/mannenmode-kapper-barbershop-transformation.jpg": "/images/blog/mannenmode-kapper-barbershop-transformation-2.jpg",
    "/images/blog/meer-google-reviews-als-kapper.png": "/images/blog/meer-google-reviews-als-kapper-2.jpg",
    "/images/blog/meertalige-ai-telefonist-kapsalon-engels-pools.jpg": "/images/blog/meertalige-ai-telefonist-kapsalon-engels-pools-2.jpg",
    "/images/blog/merkverhaal-kapsalon-klanten-binden.jpg": "/images/blog/merkverhaal-kapsalon-klanten-binden-2.jpg",
    "/images/blog/mobiel-boeken-salon-8-verbeteringen-conversie.jpg": "/images/blog/mobiel-boeken-salon-8-verbeteringen-conversie-2.jpg",
    "/images/blog/mond-tot-mondreclame-kapper.png": "/images/blog/mond-tot-mondreclame-kapper-2.jpg",
    "/images/blog/multi-locatie-kapsalon-2-5-vestigingen-mkb-groei.jpg": "/images/blog/multi-locatie-kapsalon-2-5-vestigingen-mkb-groei-2.jpg",
    "/images/blog/negatieve-review-kapper-reageren.jpg": "/images/blog/negatieve-review-kapper-reageren-2.jpg",
    "/images/blog/negatieve-reviews-kapper-reageren.jpg": "/images/blog/negatieve-reviews-kapper-reageren-2.jpg",
    "/images/blog/nfc-kaart-reviews-kapper.jpg": "/images/blog/nfc-kaart-reviews-kapper-2.jpg",
    "/images/blog/nieuwe-klanten-werven-kapper.jpg": "/images/blog/nieuwe-klanten-werven-kapper-2.jpg",
    "/images/blog/no-show-kosten-kapsalon.jpg": "/images/blog/no-show-kosten-kapsalon-2.jpg",
    "/images/blog/no-shows-kapsalon-voorkomen.jpg": "/images/blog/no-shows-kapsalon-voorkomen-2.jpg",
    "/images/blog/no-shows-kosten-kapsalon-per-jaar.jpg": "/images/blog/no-shows-kosten-kapsalon-per-jaar-2.jpg",
    "/images/blog/no-shows-voorkomen-kapsalon.png": "/images/blog/no-shows-voorkomen-kapsalon-2.jpg",
    "/images/blog/online-afspraak-maken-kapper-boekingsflow-fricties.jpg": "/images/blog/online-afspraak-maken-kapper-boekingsflow-fricties-2.jpg",
    "/images/blog/online-boeken-kapper.png": "/images/blog/online-boeken-kapper-2.jpg",
    "/images/blog/online-boekingssysteem-kapper-4-opties-vergeleken.jpg": "/images/blog/online-boekingssysteem-kapper-4-opties-vergeleken-2.jpg",
    "/images/blog/online-marketing-kapsalon-kosten-per-maand.jpg": "/images/blog/online-marketing-kapsalon-kosten-per-maand-2.jpg",
    "/images/blog/online-reputatie-kapper-reviews.png": "/images/blog/online-reputatie-kapper-reviews-2.jpg",
    "/images/blog/personal-branding-kapper-naam-in-regio.png": "/images/blog/personal-branding-kapper-naam-in-regio-2.jpg",
    "/images/blog/personal-branding-stylist-volle-eigen-agenda.jpg": "/images/blog/personal-branding-stylist-volle-eigen-agenda-2.jpg",
    "/images/blog/photoshoot-kapsalon-12-maanden-content.jpg": "/images/blog/photoshoot-kapsalon-12-maanden-content-2.jpg",
    "/images/blog/reactietijd-kapper-sneller-reageren-meer-klanten.jpg": "/images/blog/reactietijd-kapper-sneller-reageren-meer-klanten-2.jpg",
    "/images/blog/review-borden-kapsalon-nfc-qr-sticker.jpg": "/images/blog/review-borden-kapsalon-nfc-qr-sticker-2.jpg",
    "/images/blog/review-reactie-templates-kapper.jpg": "/images/blog/review-reactie-templates-kapper-2.jpg",
    "/images/blog/review-vragen-timing-kapper.jpg": "/images/blog/review-vragen-timing-kapper-2.jpg",
    "/images/blog/reviews-automatisch-verzamelen-kapper.jpg": "/images/blog/reviews-automatisch-verzamelen-kapper-2.jpg",
    "/images/blog/robot-knipt-beter-dan-jij.jpg": "/images/blog/robot-knipt-beter-dan-jij-2.jpg",
    "/images/blog/salon-overname-van-loondienst-naar-eigen-salon.jpg": "/images/blog/salon-overname-van-loondienst-naar-eigen-salon-2.jpg",
    "/images/blog/salonized-alternatief-zonder-commissie.jpg": "/images/blog/salonized-alternatief-zonder-commissie-2.jpg",
    "/images/blog/salonized-kosten-per-jaar-rekenvoorbeeld-kapsalon.jpg": "/images/blog/salonized-kosten-per-jaar-rekenvoorbeeld-kapsalon-2.jpg",
    "/images/blog/salonpagina-boekingsplatform-eigen-vindbaarheid-kapsalon.jpg": "/images/blog/salonpagina-boekingsplatform-eigen-vindbaarheid-kapsalon-2.jpg",
    "/images/blog/same-day-boeking-kapsalon.jpg": "/images/blog/same-day-boeking-kapsalon-2.jpg",
    "/images/blog/samenwerken-als-kapper-partnerschappen.png": "/images/blog/samenwerken-als-kapper-partnerschappen-2.jpg",
    "/images/blog/schema-markup-kapsalon-rich-snippets.jpg": "/images/blog/schema-markup-kapsalon-rich-snippets-2.jpg",
    "/images/blog/seizoenstrends-kapper-omzet.png": "/images/blog/seizoenstrends-kapper-omzet-2.jpg",
    "/images/blog/senior-haar-oncology-haarverlies-kapper-specialisme.jpg": "/images/blog/senior-haar-oncology-haarverlies-kapper-specialisme-2.jpg",
    "/images/blog/social-media-kappers-instagram.jpg": "/images/blog/social-media-kappers-instagram-2.jpg",
    "/images/blog/social-media-kappers-instagram.png": "/images/blog/social-media-kappers-instagram-2.jpg",
    "/images/blog/specialiseren-kapper-niche-expertise.png": "/images/blog/specialiseren-kapper-niche-expertise-2.jpg",
    "/images/blog/stoel-rental-freelance-stylisten-kapsalon.jpg": "/images/blog/stoel-rental-freelance-stylisten-kapsalon-2.jpg",
    "/images/blog/tiktok-voor-kappers-eerste-video.jpg": "/images/blog/tiktok-voor-kappers-eerste-video-2.jpg",
    "/images/blog/treatwell-alternatief-kapper.jpg": "/images/blog/treatwell-alternatief-kapper-2.jpg",
    "/images/blog/treatwell-vs-kapperai-welke-past-bij-jouw-salon.png": "/images/blog/treatwell-vs-kapperai-welke-past-bij-jouw-salon-2.jpg",
    "/images/blog/trust-signals-kapper-website-converteren.jpg": "/images/blog/trust-signals-kapper-website-converteren-2.jpg",
    "/images/blog/upselling-kapsalon-4-momenten-zonder-pushy.jpg": "/images/blog/upselling-kapsalon-4-momenten-zonder-pushy-2.jpg",
    "/images/blog/voice-ai-of-antwoorddienst-voor-kapsalons-roi-vergelijking.jpg": "/images/blog/voice-ai-of-antwoorddienst-voor-kapsalons-roi-vergelijking-2.jpg",
    "/images/blog/voice-ai-receptionist-kapsalon-vervangen-versterken.jpg": "/images/blog/voice-ai-receptionist-kapsalon-vervangen-versterken-2.jpg",
    "/images/blog/voice-ai-vs-voicemail-kapsalon.jpg": "/images/blog/voice-ai-vs-voicemail-kapsalon-2.jpg",
    "/images/blog/wachtlijst-kapsalon-lege-plekken-opvullen.jpg": "/images/blog/wachtlijst-kapsalon-lege-plekken-opvullen-2.jpg",
    "/images/blog/wat-je-chatbot-over-prijzen-mag-zeggen-kapsalon.jpg": "/images/blog/wat-je-chatbot-over-prijzen-mag-zeggen-kapsalon-2.jpg",
    "/images/blog/webshop-voor-kappers-aftercare-marges.jpg": "/images/blog/webshop-voor-kappers-aftercare-marges-2.jpg",
    "/images/blog/welkom-mailflow-kapsalon-nieuwe-klanten.jpg": "/images/blog/welkom-mailflow-kapsalon-nieuwe-klanten-2.jpg",
    "/images/blog/whatsapp-chatbot-kapsalon-avondaanvragen.jpg": "/images/blog/whatsapp-chatbot-kapsalon-avondaanvragen-2.jpg",
    "/images/blog/whatsapp-herinneringen-chatbot-combineren.jpg": "/images/blog/whatsapp-herinneringen-chatbot-combineren-2.jpg",
    "/images/blog/whatsapp-nazorg-kappers-rebook-flow.jpg": "/images/blog/whatsapp-nazorg-kappers-rebook-flow-2.jpg",
    "/images/blog/workflow-automatisering-kapsalon-hoogste-roi.jpg": "/images/blog/workflow-automatisering-kapsalon-hoogste-roi-2.jpg"
};

function getSupportImage(heroImage: string): string {
    return cardHovers[heroImage] || "";
}

export default function BlogGrid({ posts, clusters }: BlogGridProps) {
    const [activeCluster, setActiveCluster] = useState<string>("all");

    const filteredPosts = useMemo(() => {
        if (activeCluster === "all") return posts;
        return posts.filter((post) => post.cluster === activeCluster);
    }, [posts, activeCluster]);

    return (
        <>
            {/* Filter buttons */}
            <div className="flex flex-wrap gap-2 justify-center mb-10">
                <button
                    onClick={() => setActiveCluster("all")}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                        activeCluster === "all"
                            ? "bg-[var(--secondary)] text-white shadow-md"
                            : "bg-[var(--secondary)]/10 text-[var(--foreground-accent)] hover:bg-[var(--secondary)]/20"
                    }`}
                >
                    Alles ({posts.length})
                </button>
                {clusters.map((cluster) => (
                    <button
                        key={cluster.id}
                        onClick={() => setActiveCluster(cluster.id)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                            activeCluster === cluster.id
                                ? "bg-[var(--secondary)] text-white shadow-md"
                                : "bg-[var(--secondary)]/10 text-[var(--foreground-accent)] hover:bg-[var(--secondary)]/20"
                        }`}
                    >
                        {cluster.label} ({cluster.count})
                    </button>
                ))}
            </div>

            {/* Post grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredPosts.map((post, index) => (
                    <div
                        key={post.slug}
                        className="group flex flex-col h-full border border-[var(--card-border)] bg-[var(--card-background)] rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                    >
                        <Link
                            href={`/blog/${post.slug}`}
                            className="blog-card-img relative w-full overflow-hidden"
                        >
                            {/* The first picture is the page's largest paint, so it never waits for lazy loading and is
                                fetched first (measured 11-11: lazy-loaded LCP on mobile). The rest stay lazy so they do not compete. */}
                            <Image
                                src={post.image} sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                                alt={post.title}
                                aria-describedby={post.aiImage ? aiLabelId(post.image) : undefined}
                                fill
                                loading={index === 0 ? "eager" : "lazy"}
                                fetchPriority={index === 0 ? "high" : "auto"}
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            {getSupportImage(post.image) && (
                                <img
                                    src={getSupportImage(post.image)}
                                    alt={post.title}
                                    aria-describedby={post.aiImage ? aiLabelId(post.image) : undefined}
                                    loading="lazy"
                                    className="absolute inset-0 z-10 w-full h-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                                />
                            )}
                            {post.aiImage && <AiLabel id={aiLabelId(post.image)} />}
                        </Link>
                        <div className="flex flex-col flex-grow p-6">
                            <div className="flex gap-2 mb-3 flex-wrap">
                                {post.tags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="text-xs font-semibold text-[var(--secondary)] bg-[var(--secondary)]/10 px-2 py-1 rounded-full"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                            <Link href={`/blog/${post.slug}`}>
                                <h2 className="text-xl font-bold mb-3 text-[var(--foreground)] group-hover:text-[var(--secondary)] transition-colors line-clamp-2">
                                    {post.title}
                                </h2>
                            </Link>
                            <p className="text-[var(--foreground-accent)] text-sm mb-4 line-clamp-3">
                                {post.excerpt}
                            </p>
                            <div className="mt-auto flex items-center justify-between text-xs text-[var(--foreground-accent)]">
                                <span>
                                    {new Date(post.date).toLocaleDateString("nl-NL", { timeZone: "Europe/Amsterdam",
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric",
                                    })}
                                </span>
                                {post.author && (
                                    <div className="flex items-center gap-2">
                                        <Image
                                            src={post.author.image}
                                            alt={post.author.name}
                                            width={24}
                                            height={24}
                                            className="rounded-full"
                                        />
                                        <span>{post.author.name}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {filteredPosts.length === 0 && (
                <p className="text-center text-[var(--foreground-accent)] py-12">
                    Geen artikelen gevonden in deze categorie.
                </p>
            )}
        </>
    );
}
