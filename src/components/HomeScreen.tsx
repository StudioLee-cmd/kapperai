import Image from 'next/image';
import styles from './Home.module.css';

const screens = {
    editorial: { alt: 'Voorbeeldwebsite Editorial, met behandelingen en een boekingsknop', width: 1000, height: 625 },
    licht: { alt: 'Voorbeeldwebsite Licht met een groepsportret en een boekingsknop', width: 1000, height: 625 },
    scan: { alt: 'Scanformulier met velden voor naam, website en e-mailadres', width: 556, height: 590 },
    demo: { alt: 'Demoformulier met e-mailadres en een optioneel telefoonnummer', width: 494, height: 484 },
    chooser: { alt: 'De ontwerpkeuze met de voorbeelden Editorial, Nacht en Licht', width: 1156, height: 405 },
};

export default function HomeScreen({ name, caption, priority = false }: {
    name: keyof typeof screens;
    caption: string;
    priority?: boolean;
}) {
    return (
        <figure className={styles.screen}>
            <figcaption className={styles.screenCaption}>
                <span aria-hidden="true" />
                {caption}
            </figcaption>
            <Image src={`/images/home/${name}.webp`} {...screens[name]} sizes="(max-width: 760px) 94vw, 65vw" priority={priority} loading={priority ? undefined : name === 'licht' ? 'lazy' : 'eager'} unoptimized />
        </figure>
    );
}
