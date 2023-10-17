import {Box, Heading, Text} from '@chakra-ui/react';
import {RomaniLanguage} from "../components/RomaniLanguage.tsx";

export const RomaniPage = () => {
    return (
        <Box>
            <Text fontSize="60px" paddingLeft="40px"> Romani Sprache </Text>
            <Text fontSize="16px" paddingLeft="40px" maxWidth="900" paddingRight="40px" paddingBottom="60px"
            >
                Roma, Sinti, Kale und viele andere europäische Bevölkerungsgruppen, die unter dem meist abwertenden
                Begriff "Zigeuner" zusammengefasst werden, bezeichnen ihre Sprache als Romani čhib, wofür im Deutschen
                meist die Bezeichnung Romanes verwendet wird. Linguistisch-genetisch handelt es sich dabei um eine
                neu-indoarische Sprache des indo-iranischen Zweig der indo-europäischen Sprachen. Als indoarische
                Diaspora-Sprache, die nur außerhalb des indischen Subkontinents vorkommt, ist Romani seit dem
                Mittelalter in Europa präsent und ist heute fester Bestandteil der europäischen Sprachenvielfalt. Die im
                Folgenden aufgelisteten sieben Factsheets skizzieren das Romanes in seiner Gesamtheit.
            </Text>
            <RomaniLanguage
                headerContent="Romani Long Text Europas Bla"
                textContent="...befasst sich mit der genetischen Zugehörig- keit sowie der Wissenschafts-
                und Sprach-geschichte des Romani und der Romani-Linguistik."
                downloadLink="https://google.com">
            </RomaniLanguage>
            <RomaniLanguage
                headerContent="Wörter"
                textContent="...befasst sich mit der genetischen Zugehörig- keit sowie der Wissenschafts-
                und Sprach-geschichte des Romani und der Romani-Linguistik."
                downloadLink="https://google.com">
            </RomaniLanguage>
            <RomaniLanguage
                headerContent="Laute"
                textContent="...befasst sich mit der genetischen Zugehörig- keit sowie der Wissenschafts-
                und Sprach-geschichte des Romani und der Romani-Linguistik."
                downloadLink="https://google.com">
            </RomaniLanguage>
            <RomaniLanguage
                headerContent="Wörter"
                textContent="...befasst sich mit der genetischen Zugehörig- keit sowie der Wissenschafts-
                und Sprach-geschichte des Romani und der Romani-Linguistik."
                downloadLink="https://google.com">
            </RomaniLanguage>
        </Box>
    );
};