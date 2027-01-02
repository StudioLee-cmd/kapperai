import Link from 'next/link';
import { HiArrowRight, HiCheck, HiOutlinePhone } from 'react-icons/hi2';
import HomeScreen from './HomeScreen';
import { ezidaPlan } from '@/data/ezidaPlan';
import { trialLink } from '@/data/footer';
import { bookingExample, heroDetails, homeAsks } from '@/data/hero';
import styles from './Home.module.css';

export default function Hero() {
    return (
        <section id="hero" className={styles.hero} aria-labelledby="homepage-heading">
            <div className={styles.heroInner}>
                <div className={styles.heroCopy}>
                    <h1 id="homepage-heading" className={styles.headline}>
                        Je <b className={styles.knipt}>salon online.</b><br /><em>Jij aan het knippen.</em>
                    </h1>
                    <p className={styles.lead}>{heroDetails.subheading}</p>
                    <div className={styles.actions}>
                        <Link className={styles.primary} href={homeAsks.scan.href}>
                            {homeAsks.scan.label} <HiArrowRight aria-hidden="true" />
                        </Link>
                        <Link className={styles.secondary} href={homeAsks.demo.href}>
                            <HiOutlinePhone aria-hidden="true" /> {homeAsks.demo.label}
                        </Link>
                    </div>
                    <p className={styles.note}>Scan je huidige website. Gratis rapport per mail, zonder abonnement.</p>
                </div>

                <div className={styles.priceLine}>
                    <p>Salonwebsite met chatbot <strong>{`€${ezidaPlan.price} ${ezidaPlan.period}.`}</strong>
                        {' '}<span>{heroDetails.phoneOffer}</span>
                    </p>
                    <div className={styles.priceLinks}>
                        <Link href="/tarieven">Bekijk de tarieven</Link>
                        <Link href={trialLink.url}>{trialLink.text}</Link>
                    </div>
                </div>

                <div className={styles.heroStage}>
                    <HomeScreen name="editorial" caption="Voorbeeldwebsite · Editorial" priority />
                    <figure className={styles.figure} data-explains="flow"
                        data-gets="Een klant boekt telefonisch een knipbeurt terwijl jij doorwerkt.">
                        <figcaption className={styles.caption}>Voorbeeld van een telefoontje</figcaption>
                        <div className={styles.phone}>
                            <div className={styles.phoneHeader}>
                                <span className={styles.phoneIcon}><HiOutlinePhone aria-hidden="true" /></span>
                                <div><strong>Inkomend gesprek</strong><small>{bookingExample.customer} belt de kapsalon</small></div>
                            </div>
                            <p className={styles.bubble} data-step="1">{bookingExample.request}</p>
                            <p className={styles.reply} data-step="2">
                                <strong>KapperAI</strong>
                                Zeker, {bookingExample.customer}. Ik boek je voor morgen om {bookingExample.time} uur.
                            </p>
                            <div className={styles.booking} data-step="3">
                                <span className={styles.bookingIcon}><HiCheck aria-hidden="true" /></span>
                                <div><strong>Afspraak in de agenda</strong><small>Morgen · {bookingExample.time} · {bookingExample.service}</small></div>
                            </div>
                        </div>
                    </figure>
                </div>
            </div>
        </section>
    );
}
