import type { Metadata, ResolvingMetadata } from 'next';
import Link from 'next/link';
import { HiArrowRight, HiOutlinePhone, HiOutlineChatBubbleLeftRight, HiOutlineCalendarDays, HiOutlineBellAlert, HiOutlineGlobeAlt } from 'react-icons/hi2';
import Hero from '@/components/Hero';
import HomeLatestBlogs from '@/components/HomeLatestBlogs';
import SiteSchema from '@/components/SiteSchema';
import Testimonials from '@/components/Testimonials';
import HomeScreen from '@/components/HomeScreen';
import { bookingExample, heroDetails, homeAsks } from '@/data/hero';
import { proofBlock } from '@/data/testimonials';
import styles from '@/components/Home.module.css';

const description = `KapperAI maakt salonwebsites met chatbot. ${heroDetails.phoneOffer} Bekijk de ontwerpen en doe de gratis AI & SEO-scan.`;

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
        description: `${heroDetails.phoneOffer} Laat je e-mailadres achter voor de demo. Daarna kies je zelf of je een gesprek plant.`,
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
                <figure className={styles.flow} data-explains="flow"
                    data-gets="Je ziet de afspraak in je agenda en je klant krijgt een herinnering.">
                    <figcaption>Voorbeeldafspraak van {bookingExample.customer}</figcaption>
                    <div className={styles.flowEntry} data-step="1">
                        <Link href="/chatbot">
                            <strong><HiOutlineChatBubbleLeftRight aria-hidden="true" /> Chatbot op je website</strong>
                            <span className={styles.bubble}>{bookingExample.request}</span>
                            <span className={styles.reply}>Ja, {bookingExample.customer}. Je staat voor morgen om {bookingExample.time} uur in de agenda.</span>
                        </Link>
                        <Link href="/voice-ai">
                            <strong><HiOutlinePhone aria-hidden="true" /> Of via de AI-telefonist</strong>
                            <span>Als {bookingExample.customer} belt, boekt de AI-telefonist in dezelfde agenda.</span>
                            <small>Betaalde uitbreiding</small>
                        </Link>
                    </div>
                    <span className={styles.flowConnector} aria-hidden="true" />
                    <div className={styles.flowAgenda} data-step="2">
                        <strong><HiOutlineCalendarDays aria-hidden="true" /> Je agenda · Morgen</strong>
                        <div className={styles.slot}>
                            <time dateTime="14:00">{bookingExample.time}</time>
                            <div className={styles.booking}>
                                <span><b>{bookingExample.customer}</b><br />{bookingExample.service}</span>
                            </div>
                        </div>
                        <div className={styles.slot}>
                            <time dateTime="14:30">14.30</time>
                        </div>
                    </div>
                    <span className={styles.flowConnector} aria-hidden="true" />
                    <Link href="/automatisering" className={styles.flowReminder} data-step="3">
                        <strong><HiOutlineBellAlert aria-hidden="true" /> Herinnering via WhatsApp</strong>
                        <span className={styles.bubble}>
                            Hoi {bookingExample.customer}, morgen om {bookingExample.time} uur verwachten we je voor een knipbeurt.
                            Tot dan! Even verzetten? App ons gerust.
                        </span>
                        <small>Een dag voor de afspraak</small>
                    </Link>
                </figure>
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
