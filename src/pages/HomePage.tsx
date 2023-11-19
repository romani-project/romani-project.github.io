import {Flex, Text, Box, useMediaQuery} from "@chakra-ui/react";
import {ImageViewer} from "../components/ImageViewer.tsx";
import {DialectBoxes} from "../components/DialectBoxes.tsx";
import YouTubeEmbed from "../components/YouTubeEmbed.tsx";

export const HomePage = () => {
    const [isMobile] = useMediaQuery("(max-width: 750px)");

    return (
        <Flex
            direction={"column"}
        >
            <ImageViewer></ImageViewer>
            <Text
                maxWidth={1600}
                marginY={0}
                fontSize={isMobile ? 15 : 40}
                marginTop={isMobile ? 40 : 75}
                marginLeft={isMobile ? 10 : 40}
            >
                Das vor allem von der Volksgruppenförderung des Bundeskanzleramts unterstützte [romani] Projekt widmet
                sich der Dokumentation der Sprache der größten Minderheit Europas, dem Romani oder Romanes. Es zeichnet
                sich durch seine Ausrichtung als angewandte Forschung im öffentlichen Interesse aus.
            </Text>
            <Text
                marginLeft={isMobile ? 10 : 40}
                fontSize={22}
            >
                Die Dialekte sind vielseitig
            </Text>
            <DialectBoxes></DialectBoxes>
            <Text
                maxWidth={1600}
                marginY={0}
                fontSize={isMobile ? 15 : 40}
                marginTop={isMobile ? 40 : 75}
                marginLeft={isMobile ? 10 : 40}
            >
                Initiator des [romani] Projekt ist der Forscher Mozes F. Heinschink.
                Er stellte als Mitglied des Vereins Romano Centro den Kontakt
                zwischen Emmerich Gärtner-Horvath – mittlerweile Vorsitzender
                des Volksgruppenbeirats – und Mitarbeiter*innen des Instituts für Sprachwissenschaft der Universität
                Graz her.
            </Text>
            <Box
                padding={isMobile ? 10 : 150}
            >
                <YouTubeEmbed
                    title="Title of Illustration"
                    videoId="dQw4w9WgXcQ"
                    description="Initiator des [romani] Projekt ist der Forscher Mozes F. Heinschink. Er stellte als Mitglied des Vereins Romano Centro den Kontakt zwischen Emmerich Gärtner-Horvath – mittlerweile Vorsitzender des Volksgruppenbeirats – und Mitarbeiter*innen des Instituts für Sprachwissenschaft der Universität Graz her.
Initiator des [romani] Projekt ist der Forscher Mozes F. Heinschink. Er stellte als Mitglied des Vereins Romano Centro den Kontakt zwischen Emmerich Gärtner-Horvath – mittlerweile Vorsitzender des Volksgruppenbeirats – und Mitarbeiter*innen des Instituts für Sprachwissenschaft der Universität Graz her."
                    fontColor={"var(--romani-blue)"}
                />
            </Box>
            <Text
                maxWidth={1600}
                marginY={0}
                fontSize={isMobile ? 15 : 40}
                marginTop={isMobile ? 40 : 75}
                marginLeft={isMobile ? 10 : 40}
            >
                Zu Beginn des [romani] Projekt steht die Kodifizierung und Didaktisierung des Roman, wie das Burgenland-Romanes in der Eigenbezeichnung heißt. Ab 1999 in Medien und Unterricht präsent, wird Roman 2011 von der UNESCO zum immateriellen Kulturerbe der Republik Österreich erklärt. 1996 startet die vom Wiener Verein Romano Centro initiierte Kodifizierung des Lovara-Romani.
                Internationale Unterstützung, vor allem seitens der Europäischen Union, der Open Society Foundation und des Europarats ermöglichen die Dokumentation der Pluralität europäischer Rom*nija.
            </Text>
            <Text
                maxWidth={1600}
                marginY={0}
                fontSize={isMobile ? 15 : 22}
                marginTop={isMobile ? 40 : 75}
                marginLeft={isMobile ? 10 : 40}
            >
                Ergebnisse davon sind u.a. die Factsheets on Romani Culture, History and Language des Europarats, die im Rahmen
                des EU-Projekts QualiRom erarbeiteten Lehrmaterialien und RomLex; eine unter Beteiligung von 16 jungen Rom*nija erstellte lexikalische Datenbank, die heute die weltweit primäre Ressource zum Vokabular des Romanes ist.
            </Text>
            <Box
                marginTop={isMobile ? 40 : 75}
                padding={isMobile ? 10 : 150}
                bgColor={"var(--romani-blue)"}
            >
                <YouTubeEmbed
                    title="Interviews"
                    videoId="dQw4w9WgXcQ"
                    description="Initiator des [romani] Projekt ist der Forscher Mozes F. Heinschink. Er stellte als Mitglied des Vereins Romano Centro den Kontakt zwischen Emmerich Gärtner-Horvath – mittlerweile Vorsitzender des Volksgruppenbeirats – und Mitarbeiter*innen des Instituts für Sprachwissenschaft der Universität Graz her.
Initiator des [romani] Projekt ist der Forscher Mozes F. Heinschink. Er stellte als Mitglied des Vereins Romano Centro den Kontakt zwischen Emmerich Gärtner-Horvath – mittlerweile Vorsitzender des Volksgruppenbeirats – und Mitarbeiter*innen des Instituts für Sprachwissenschaft der Universität Graz her."
                    fontColor={"white"}
                />
            </Box>
            <Text
                maxWidth={1600}
                marginY={0}
                fontSize={isMobile ? 15 : 22}
                marginTop={isMobile ? 40 : 75}
                marginLeft={isMobile ? 10 : 40}
                >
                Team und Beteilgte – [romani] projects
            </Text>

            <Text
                maxWidth={1600}
                marginY={0}
                fontSize={isMobile ? 10 : 20}
                marginTop={isMobile ? 10 : 35}
                marginLeft={isMobile ? 10 : 40}>
                Gerd AMBROSCH 🞵 Živa ANTAUER 🞵 Marton BALO 🞵 Irmela BAJRAMOVSKA 🞵 Samanta BARANJA 🞵 Zuzana BODNAROVA 🞵 Petra CECH 🞵 Olga CHASHCHIKINA 🞵 Patrik ČONKA 🞵 Katharina DEMAN (MARTENS) 🞵 Valentin EDELSBRUNNER 🞵 Barka EMINI 🞵 Christiane FENNESZ-JUHASZ 🞵 Ivana FERENCOVA 🞵 Martin FRIPPERTINGER 🞵 Emmerich GÄRTNER-HORVATH 🞵 Ursula GLÄSER 🞵 Andreas GSTETTNER 🞵 Alexander GUSAK 🞵 Dieter HALWACHS 🞵 Mozes HEINSCHINK 🞵 Erika HORVATH 🞵 Marton HORVATH 🞵 Anton HORVATH 🞵 Susanne HORVATH 🞵 Ludwig HORVATH 🞵 Annemarie HUBER 🞵 Carl-Heinz HUBER 🞵 Amela ISMAILI 🞵 Jelena JOVANOVIĆ 🞵 Krystyna KONOVALOVA 🞵Astrid KURY 🞵 Goran LAKATUŠ 🞵 Kerieva MCCORMICK 🞵 Metodi METODIJEV 🞵 Ulrike PAWLATA 🞵 Luzia PLANSKY 🞵 Cornelia PURR 🞵 Ursula RAUCH 🞵 Daphne REITINGER 🞵 Astrid SABAINI (RADER) 🞵 Rene SARKÖZY 🞵 Bernhard SCHEUCHER 🞵 Dieter SCHICKER 🞵 Linda SCHNEIDER 🞵 Barbara SCHRAMMEL 🞵 Tobias SCHRANK 🞵 Adi SINANI 🞵 Elvira SKENDEROVSKA 🞵 Karl SORNIG 🞵 Erich STAMBERGER  🞵 Petra STEINKELLNER 🞵 Marco STOLFO 🞵 Lev TCHERENKOV 🞵 Michael TEICHMANN 🞵 Anton TENSER 🞵 Barbara TIEFENBACHER 🞵 Chiara TRIBULATO 🞵 Alfred WALZ 🞵 Christine WASSERMANN 🞵 Hildegard WEIDACHER-GRUBER 🞵 Cornelia WIEDENHOFER 🞵  Jakob WIEDNER 🞵 Marcus WIESNER 🞵 Anna WINDISCH 🞵 Michael WOGG 🞵 Mihaela ZATREANU.
            </Text>

        </Flex>
    );
};