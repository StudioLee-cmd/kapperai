import type { Metadata, ResolvingMetadata } from 'next';
import Link from 'next/link';
import {
    HiArrowRight,
    HiOutlineChatBubbleLeftRight,
    HiOutlineComputerDesktop,
    HiOutlineMegaphone,
    HiOutlinePhone,
} from 'react-icons/hi2';
import Hero from '@/components/Hero';
import HomeLatestBlogs from '@/components/HomeLatestBlogs';
import SiteSchema from '@/components/SiteSchema';
import Testimonials from '@/components/Testimonials';
import { ezidaPlan } from '@/data/ezidaPlan';
import { trialLink } from '@/data/footer';
import { homeAsks } from '@/data/hero';
import { proofBlock } from '@/data/testimonials';
import styles from '@/components/Home.module.css';

const description = 'Jij knipt. KapperAI neemt op en plant afspraken voor je kapsalon. Bekijk een voorbeeldgesprek of vraag de gratis AI & SEO-scan voor je website aan.';

export async function generateMetadata(_: unknown, parent: ResolvingMetadata): Promise<Metadata> {
    const { openGraph, twitter } = await parent;
    return {
        description,
        alternates: { canonical: '/' },
        openGraph: {
            title: openGraph?.title.absolute,
            description,
            url: openGraph?.url ?? undefined,
            type: 'website',
            locale: openGraph?.locale,
            images: openGraph?.images,
        },
        twitter: {
            card: 'summary_large_image',
            title: twitter?.title.absolute,
            description,
            images: twitter?.images,
        },
    };
}

const services = [
    {
        title: 'AI-telefonist',
        href: '/voice-ai',
        description: 'Laat je salon opnemen en afspraken inplannen als je handen vol zijn.',
        icon: HiOutlinePhone,
    },
    {
        title: 'Chatbot voor je salon',
        href: '/chatbot',
        description: 'Geef klanten antwoord op vragen over openingstijden en behandelingen.',
        icon: HiOutlineChatBubbleLeftRight,
    },
    {
        title: 'Website voor je kapsalon',
        href: '/gratis-website',
        description: 'Laat je behandelingen zien en maak online boeken makkelijker.',
        icon: HiOutlineComputerDesktop,
    },
    {
        title: 'Salonautomatisering',
        href: '/automatisering',
        description: 'Regel herinneringen en houd contact met klanten na hun bezoek.',
        icon: HiOutlineMegaphone,
    },
];

export default function HomePage() {
    return (
        <div className={styles.home}>
            <SiteSchema />
            <Hero />
            <div className={styles.priceLine}>
                <div>
                    <p>
                        Salonwebsite met chatbot <strong>vanaf €{ezidaPlan.price} {ezidaPlan.period}</strong>.
                        {' '}<span className={styles.priceAddon}>AI-telefonist als betaalde uitbreiding.</span>
                    </p>
                    <Link href="/tarieven">Bekijk de tarieven</Link>
                    <Link href={trialLink.url}>{trialLink.text}</Link>
                </div>
            </div>
            <section id="diensten" className={styles.section} aria-labelledby="services-heading">
                <h2 id="services-heading">Wat kan KapperAI voor je salon doen?</h2>
                <div className={styles.services}>
                    {services.map(({ title, href, description, icon: Icon }) => (
                        <Link className={styles.service} key={href} href={href}>
                            <Icon className={styles.serviceIcon} aria-hidden="true" />
                            <div><h3>{title}</h3><p>{description}</p></div>
                            <HiArrowRight className={styles.serviceArrow} aria-hidden="true" />
                        </Link>
                    ))}
                </div>
                <ul className={styles.moreServices}>
                    <li><Link href="/seo">Lokale SEO</Link></li>
                    <li><Link href="/reviews">Reviews</Link></li>
                    <li><Link href="/review-pakket">Reviewpakket</Link></li>
                    <li><Link href="/social-media">Social media</Link></li>
                    <li><Link href="/crm">Klantbeheer</Link></li>
                </ul>
            </section>

            <section className={styles.offer} aria-labelledby="offer-heading">
                <div className={styles.section}>
                    <div>
                        <h2 id="offer-heading">Eerst zien hoe <em>je nieuwe site</em> eruitziet?</h2>
                        <p>Vraag een gratis ontwerp aan voor je kapsalon. Het ontwerp is van jou.</p>
                    </div>
                    <div className={styles.actions}>
                        <Link className={styles.primary} href={homeAsks.design.href}>
                            {homeAsks.design.label} <HiArrowRight aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </section>

            {proofBlock.section && (
                <section id="testimonials" className={styles.section}>
                    <h2>{proofBlock.section.title}</h2>
                    <p>{proofBlock.section.description}</p>
                    <Testimonials />
                </section>
            )}

            <HomeLatestBlogs />
        </div>
    );
}
