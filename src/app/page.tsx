import type { Metadata, ResolvingMetadata } from 'next';
import Link from 'next/link';
import { HiArrowRight, HiOutlinePhone, HiOutlineChatBubbleLeftRight, HiOutlineCalendarDays, HiOutlineBellAlert, HiOutlineGlobeAlt } from 'react-icons/hi2';
import Hero from '@/components/Hero';
import HomeLatestBlogs from '@/components/HomeLatestBlogs';
import SiteSchema from '@/components/SiteSchema';
import Testimonials from '@/components/Testimonials';
import HomeScreen from '@/components/HomeScreen';
import { homeAsks } from '@/data/hero';
import { proofBlock } from '@/data/testimonials';
import styles from '@/components/Home.module.css';

const description = 'KapperAI maakt salonwebsites met chatbot. Bekijk echte ontwerpvoorbeelden, zie hoe de optionele AI-telefonist afspraken plant en doe de gratis AI & SEO-scan.';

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

const steps = [
    {
        title: 'Bekijk waar je salon online kansen mist',
        description: 'Vul je naam, website en e-mailadres in. Je ontvangt je score en de belangrijkste verbeterpunten in je inbox.',
        action: homeAsks.scan,
        name: 'scan',
        caption: 'Het aanvraagformulier voor je gratis scan',
    },
    {
        title: 'Probeer de AI-telefonist',
        description: 'Laat je e-mailadres achter voor de demo. Daarna kies je zelf of je een gesprek plant.',
        action: homeAsks.demo,
        name: 'demo',
        caption: 'Het eerste scherm van de demo-aanvraag',
    },
    {
        title: 'Bekijk een ontwerp op jouw naam',
        description: 'Kies een website en vul je bedrijfsnaam en plaats in. Het ontwerpbestand krijg je gratis mee.',
        action: homeAsks.design,
        name: 'chooser',
        caption: 'De ontwerpkeuze van KapperAI',
    },
] as const;

export default function HomePage() {
    return (
        <div className={styles.home}>
            <SiteSchema />
            <Hero />
            <section id="diensten" className={styles.section} aria-labelledby="services-heading">
                <h2 id="services-heading">Waar wil je mee beginnen?</h2>
                <div className={styles.steps}>
                    {steps.map(({ title, description, action, name, caption }, index) => (
                        <details key={name} name="kapperai-start" open={index === 0}>
                            <summary>
                                <span className={styles.stepNumber} aria-hidden="true">0{index + 1}</span>
                                {title}
                            </summary>
                            <div className={styles.stepBody}>
                                <p>{description}</p>
                                <Link className={styles.textLink} href={action.href}>
                                    {action.label} <HiArrowRight aria-hidden="true" />
                                </Link>
                                <HomeScreen name={name} caption={caption} />
                            </div>
                        </details>
                    ))}
                </div>
            </section>

            <section className={styles.offer} aria-labelledby="offer-heading">
                <div className={styles.section}>
                    <HomeScreen name="licht" caption="Voorbeeldwebsite · Licht" />
                    <div className={styles.featureCopy}>
                        <h2 id="offer-heading">Eerst zien hoe <em>je nieuwe site</em> eruitziet?</h2>
                        <p>Laat je behandelingen zien en maak online boeken makkelijker. Kies een ontwerp en bekijk het met de naam van jouw salon.</p>
                        <Link className={styles.primary} href={homeAsks.design.href}>
                            {homeAsks.design.label} <HiArrowRight aria-hidden="true" />
                        </Link>
                    </div>
                </div>
            </section>

            <section className={styles.section} aria-labelledby="flow-heading">
                <h2 id="flow-heading">Van klantvraag tot kappersstoel</h2>
                <div className={styles.flow}>
                    <div className={styles.flowEntry}>
                        <Link href="/chatbot">
                            <HiOutlineChatBubbleLeftRight aria-hidden="true" />
                            <span><strong>Op je website</strong><small>Klanten vinden informatie en kunnen online boeken.</small></span>
                        </Link>
                        <Link href="/voice-ai">
                            <HiOutlinePhone aria-hidden="true" />
                            <span><strong>Aan de telefoon</strong><small>Je AI-telefonist kan boeken.</small></span>
                        </Link>
                    </div>
                    <span className={styles.flowConnector} aria-hidden="true" />
                    <div className={styles.flowAgenda}>
                        <HiOutlineCalendarDays aria-hidden="true" />
                        <strong>Afspraak in je agenda</strong>
                        <small>Jij ziet wie er in je stoel zit.</small>
                    </div>
                    <span className={styles.flowConnector} aria-hidden="true" />
                    <Link href="/automatisering" className={styles.flowReminder}>
                        <HiOutlineBellAlert aria-hidden="true" />
                        <span><strong>Vóór het bezoek</strong><small>Stuur automatisch een herinnering.</small></span>
                    </Link>
                </div>
                <ul className={styles.moreServices}>
                    <li><Link href="/seo"><HiOutlineGlobeAlt aria-hidden="true" /> Lokale SEO</Link></li>
                    <li><Link href="/reviews">Reviews</Link></li>
                    <li><Link href="/review-pakket">Reviewpakket</Link></li>
                    <li><Link href="/social-media">Social media</Link></li>
                    <li><Link href="/crm">Klantbeheer</Link></li>
                </ul>
                <p className={styles.byline}>Gemaakt door Tim van StudioLee.</p>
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
