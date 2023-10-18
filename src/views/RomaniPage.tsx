import {Box, Text} from '@chakra-ui/react';
import {RomaniLanguage} from "../components/RomaniLanguage.tsx";
import useStrapiData from '../services/useStrapiData.ts';
import {EndpointTypes} from "../services/strapiConsts.ts";

export const RomaniPage = () => {
    const {data, isLoading, error} = useStrapiData(EndpointTypes.RomaniLanguageGerman);

    if (isLoading) {
        return <Text>Loading data...</Text>;
    }

    if (error) {
        return <Text>Error fetching data: {error.message}</Text>;
    }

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

            {data && data.map((item, index) => (
                <RomaniLanguage
                    key={index}
                    headerContent={item.TextTitle}
                    textContent={item.TextDescription}
                    downloadLink={item.pdfUrl}
                />
            ))}
        </Box>
    );
};