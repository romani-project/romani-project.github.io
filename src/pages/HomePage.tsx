import {Flex, Text, Box, useMediaQuery} from "@chakra-ui/react";
import {ImageViewer} from "../components/ImageViewer.tsx";
import {DialectBoxes} from "../components/DialectBoxes.tsx";
import YouTubeEmbed from "../components/YouTubeEmbed.tsx";
import {useTranslation} from "react-i18next";

export const HomePage = () => {
    const [isMobile] = useMediaQuery("(max-width: 966px)");
    const {t} = useTranslation();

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
                marginRight={isMobile ? 10 : 40}
            >
                {t('landingPageIntro')}
            </Text>
            <Text
                fontFamily={'Mediamoure'}
                marginLeft={isMobile ? 10 : 40}
                marginRight={isMobile ? 10 : 40}
                fontSize={22}
                marginTop={isMobile ? 40 : 75}
            >
                {t('landingPageDialects')}
            </Text>
            <DialectBoxes></DialectBoxes>
            <Text
                maxWidth={1600}
                marginY={0}
                fontSize={isMobile ? 15 : 40}
                marginTop={isMobile ? 40 : 75}
                marginLeft={isMobile ? 10 : 40}
                marginRight={isMobile ? 10 : 40}
            >
                {t('landingPageExplanation')}
            </Text>
            <Box
                padding={isMobile ? 10 : 100}
            >
                <YouTubeEmbed
                    title={t('lpLiloTitle')}
                    videoId="19r-pL6ngjk"
                    description={t('lpLiloText')}
                    fontColor={"var(--romani-blue)"}
                />
            </Box>
            <Text
                maxWidth={1600}
                marginY={0}
                fontSize={isMobile ? 15 : 40}
                marginTop={isMobile ? 30 : 45}
                marginLeft={isMobile ? 10 : 40}
                marginRight={isMobile ? 10 : 40}
            >
                {t('landingPageText')}
            </Text>

            <Text
                maxWidth={1600}
                marginY={0}
                fontSize={isMobile ? 15 : 40}
                marginTop={isMobile ? 30 : 45}
                marginLeft={isMobile ? 10 : 40}
                marginRight={isMobile ? 10 : 40}
            >
                {t('landingPageText2')}
            </Text>
            <Text
                fontFamily={'Mediamoure'}
                maxWidth={1600}
                marginY={0}
                fontSize={isMobile ? 15 : 30}
                marginTop={isMobile ? 30 : 45}
                marginLeft={isMobile ? 10 : 40}
                marginRight={isMobile ? 10 : 40}
            >
                {t('landingPageText3')}
            </Text>
            <Box
                marginTop={isMobile ? 40 : 75}
                padding={isMobile ? 10 : 100}
                bgColor={"var(--romani-blue)"}
            >
                <YouTubeEmbed
                    title={t('lpFilmTitle')}
                    videoId="dQw4w9WgXcQ"
                    description={""}
                    fontColor={"white"}
                />
            </Box>
            <Text
                fontFamily={'Mediamoure'}
                maxWidth={1600}
                marginY={0}
                fontSize={isMobile ? 15 : 30}
                marginTop={isMobile ? 40 : 75}
                marginLeft={isMobile ? 10 : 40}
                marginRight={isMobile ? 10 : 40}
            >
                Team
            </Text>

            <Text
                maxWidth={1600}
                marginY={0}
                fontSize={isMobile ? 10 : 20}
                marginTop={isMobile ? 10 : 35}
                marginLeft={isMobile ? 10 : 40}
                marginRight={isMobile ? 10 : 40}
            >
                Gerd AMBROSCH — Živa ANTAUER — Marton BALO — Irmela BAJRAMOVSKA — Samanta BARANJA — Ivana BOCKO (FERENCOVA) — Zuzana BODNAROVA — Petra CECH — Olga CHASHCHIKINA — Patrik ČONKA — Katharina DEMAN (MARTENS) — Valentin EDELSBRUNNER — Barka EMINI — Christiane FENNESZ-JUHASZ — Ivana FERENCOVA — Martin FRIPPERTINGER — Emmerich GÄRTNER-HORVATH — Ursula GLÄSER — Andreas GSTETTNER — Alexander GUSAK — Dieter HALWACHS — Mozes HEINSCHINK — Lilo HOHENBERGER — Erika HORVATH — Marton HORVATH — Anton HORVATH — Susanne HORVATH — Ludwig HORVATH — Annemarie HUBER — Carl-Heinz HUBER — Amela ISMAILI — Jelena JOVANOVIĆ — Krystyna KONOVALOVA — Astrid KURY — Goran LAKATUŠ — Franz LANDL — Kerieva MCCORMICK — Metodi METODIJEV — Ulrike PAWLATA — Luzia PLANSKY — Cornelia PURR — Ursula RAUCH — Daphne REITINGER — Astr id SABAINI (RADER) — Rene SARKÖZY — Bernhard SCHEUCHER — Dieter SCHICKER — Linda SCHNEIDER — Barbara SCHRAMMEL — Tobias SCHRANK — Adi SINANI — Elvira SKENDEROVSKA — Karl SORNIG — Erich STAMBERGER — Petra STEINKELLNER — Marco STOLFO — Lev TCHERENKOV — Michael TEICHMANN — Anton TENSER — Barbara TIEFENBACHER — Lea TITZ — Chiara TRIBULATO — Alfred WALZ — Christine WASSERMANN — Hildegard WEIDACHER-GRUBER — Cornelia WIEDENHOFER — Jakob WIEDNER — Marcus WIESNER — Anna WINDISCH — Michael WOGG — Mihaela ZATREANU.
            </Text>

        </Flex>
    );
};