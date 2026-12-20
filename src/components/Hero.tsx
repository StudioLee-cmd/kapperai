import Link from 'next/link';
import { HiArrowRight, HiCheck, HiOutlinePhone } from 'react-icons/hi2';
import { heroDetails, homeAsks } from '@/data/hero';
import styles from './Home.module.css';

export default function Hero() {
    return (
        <section id="hero" className={styles.hero} aria-labelledby="homepage-heading">
            <div className={styles.heroInner}>
                <div>
                    <h1 id="homepage-heading" className={styles.headline}>
                        {heroDetails.headingLead}{' '}<b className={styles.knipt}>{heroDetails.headingAccent}</b>{' '}<span>KapperAI <em>{heroDetails.accent}</em></span>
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
                    <p className={styles.note}>Vul je naam, website en e-mailadres in. Je ontvangt het rapport per e-mail. De scan start geen proefperiode.</p>
                    <p className={styles.byline}>Gemaakt door Tim van StudioLee.</p>
                </div>

                <figure className={styles.figure}>
                    <figcaption className={styles.caption}>Voorbeeld van een telefoontje</figcaption>
                    <div className={styles.phone}>
                        <div className={styles.phoneHeader}>
                            <span className={styles.phoneIcon}><HiOutlinePhone aria-hidden="true" /></span>
                            <div><strong>Inkomend gesprek</strong><small>Sanne belt de kapsalon</small></div>
                        </div>
                        <p className={styles.bubble}>Kan ik morgen om twee uur langskomen om te knippen?</p>
                        <p className={styles.reply}>
                            <strong>KapperAI</strong>
                            Zeker, Sanne. Ik boek je voor morgen om 14.00 uur.
                        </p>
                        <div className={styles.booking}>
                            <span className={styles.bookingIcon}><HiCheck aria-hidden="true" /></span>
                            <div><strong>Afspraak in de agenda</strong><small>Morgen · 14.00 · Knippen</small></div>
                        </div>
                    </div>
                </figure>
            </div>
        </section>
    );
}
