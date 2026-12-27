import { ezidaPlan } from './ezidaPlan';
import { heroDetails } from './hero';

export const salonQuestions = [
    {
        question: 'Wat gebeurt er als ik aan het knippen ben en een klant wil boeken?',
        answer: 'Een klant die liever typt dan belt, stelt de vraag op je website. De chatbot vraagt door als er iets ontbreekt. Wil iemand alleen de punten laten knippen of ook een kleurbehandeling? Dat maakt uit voor de tijd die je nodig hebt. De chat verzamelt de gegevens en zet de afspraak klaar. Jij ziet in je agenda wie er komt, voor welke behandeling en hoe laat. Zo hoef je de föhn niet neer te leggen om een tijdstip op te zoeken.',
    },
    {
        question: 'Wie neemt de telefoon op als ik mijn handen vol heb?',
        answer: `${heroDetails.phoneOffer} Je kiest zelf of je die erbij wilt. Als je de telefonist inschakelt, neemt die op met de naam van je salon. Een beller kan vragen wat een knipbeurt kost, wanneer je open bent en of er morgen nog plek is. De telefonist kijkt in dezelfde agenda als de chat op je website. Een afspraak die je daar al hebt staan, telt dus ook mee als iemand belt. Vraag een beldemo aan om te horen hoe zo’n gesprek klinkt.`,
    },
    {
        question: 'Kan ik mijn eigen agenda blijven gebruiken?',
        answer: 'We kijken eerst naar de agenda en het boekingssysteem waarmee je nu werkt. Het doel is dat je de afspraken op dezelfde plek terugziet als de boekingen die je zelf aan de balie maakt. Werk je nog met een papieren afsprakenboek? Dan zetten we een online agenda voor je op. Geef ook door wanneer je pauze houdt, welke behandelingen je aanbiedt en hoeveel tijd je daarvoor reserveert. Dan weet de klant wanneer er echt plek is.',
    },
    {
        question: 'Hoe kies ik een online reserveringssysteem voor mijn kapsalon?',
        answer: 'Zoek je op “online reserveringssysteem kapper”, probeer dan eerst zelf een afspraak te maken op je telefoon. Kun je een behandeling kiezen, zien hoe lang die duurt en een tijdstip vinden bij je eigen kapper? Kijk daarna wat er in de agenda van de salon verschijnt. Een klant hoeft voor een afspraak via de chat op je site geen aparte app te installeren. Jij kunt de planning in je eigen werkplek bekijken, ook als je even niet in de salon bent.',
    },
    {
        question: 'Wat krijgt mijn klant voor de afspraak te zien?',
        answer: 'Na het boeken wil je klant weten of de afspraak vaststaat. In het voorbeeld hierboven vraagt Sanne of ze morgen om twee uur terechtkan. De chat bevestigt de tijd en in de planning staat de knipbeurt bij Mila. Voor de afspraak kan je klant een herinnering krijgen. Daarin staat wanneer je iemand verwacht en hoe diegene je kan laten weten dat het tijdstip toch niet uitkomt. Zo kun je een vrijgekomen plek weer aan een ander aanbieden.',
    },
    {
        question: 'Wat als de chatbot een vraag over kleuren niet kan beantwoorden?',
        answer: 'Een vraag over je openingstijden is iets anders dan een vraag over een kleurcorrectie. Voor die laatste wil je misschien eerst zien wat er eerder met het haar is gedaan. Geef bij het inrichten aan welke vragen de chatbot zelf mag beantwoorden en wanneer je liever persoonlijk contact hebt. Als het antwoord ontbreekt, kan de chat de klant naar jou verwijzen of een terugbelverzoek noteren. Je ziet dan waar het gesprek over ging voordat je zelf contact opneemt.',
    },
    {
        question: 'Werkt dit ook als ik alleen in de salon sta?',
        answer: 'Juist als je alleen werkt, kun je niet tegelijk knippen en de agenda bijhouden. Iemand die ’s avonds na het werk op je website komt, kan alvast een vraag stellen en een afspraak kiezen. Werk je met meerdere stylisten, bespreek dan wie welke behandeling doet en op welke dagen. Een klant die bij de vaste kapper wil boeken, kan dan terecht op een moment waarop die kapper ook echt in de salon staat.',
    },
    {
        question: 'Hoe vinden nieuwe klanten mijn salon in Google?',
        answer: 'Begin met de vragen die je in de stoel hoort. Kan ik bij jullie terecht voor krullen? Wat kost een uitgroei bijwerken? Waar kan ik parkeren? Geef op je website antwoord en zet bij iedere behandeling de plaats, de prijs en de mogelijkheid om te boeken. Met de zoekwoorden uit je werkplek zie je waar mensen naar zoeken en hoe je in Google staat. Je kunt een bestaande tekst aanvullen, een artikel schrijven en verwante pagina’s met elkaar verbinden.',
    },
    {
        question: 'Wat zet ik in een advertentie voor mijn kapsalon?',
        answer: 'Wie zoekt op “advertentie kapper” wil vaak weten hoe je van een klik een afspraak maakt. Kies één behandeling en laat zien voor wie die bedoeld is. Wil je op woensdagmiddag meer klanten voor een knipbeurt? Noem de middag, de plaats en de prijs. Laat de advertentie uitkomen op de pagina waar de klant die knipbeurt kan boeken. Kijk daarna hoeveel bezoekers een afspraak maken. Zo zie je of de tekst en de beschikbare tijden bij elkaar passen.',
    },
    {
        question: 'Wat kan ik zelf aanpassen als mijn prijzen of openingstijden veranderen?',
        answer: 'Je kunt in je werkplek de teksten en foto’s van je website aanpassen. Verandert de prijs van een behandeling, kijk dan ook naar de pagina waar iemand die behandeling boekt. Bij een extra koopavond wil je dat de openingstijden en de tijden in de agenda overeenkomen. Je kunt daarnaast mails opstellen en werken aan je zichtbaarheid met artikelen en berichten voor social media. Wil je het werk uit handen geven, bespreek dan eerst wat je zelf wilt blijven doen.',
    },
    {
        question: 'Wat is gratis en waarvoor betaal ik?',
        answer: `Je kunt een ontwerp kiezen en het met je eigen salonnaam en plaats bekijken. Het ontwerpbestand mag je houden. Ook de scan van je huidige website is gratis. Je krijgt de uitslag per mail, zonder abonnement. Voor het bouwen, online zetten en onderhouden van je salonwebsite met chatbot betaal je €${ezidaPlan.price} ${ezidaPlan.period}. De chatbot heeft beperkt gebruik. ${heroDetails.phoneOffer} Op de tarievenpagina zie je wat je zelf kunt doen en wat je kunt uitbesteden.`,
    },
    {
        question: 'Waar begin ik als ik al een website heb?',
        answer: 'Laat eerst je huidige website bekijken. Vul bij de gratis scan je naam, het adres van je website en je e-mailadres in. Je kunt ook vertellen waar je tegenaan loopt. Misschien vinden klanten je wel, maar bellen ze steeds om te vragen waar ze kunnen boeken. Je krijgt per mail een score en de belangrijkste verbeterpunten. Heb je nog geen website? Kies dan een gratis ontwerp en bekijk hoe je behandelingen en je boekingsknop op het scherm van een klant staan.',
    },
];
