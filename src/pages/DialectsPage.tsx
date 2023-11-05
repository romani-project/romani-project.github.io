import {Box, Text} from "@chakra-ui/react";
import {Dialect} from "../components/Dialect.tsx";
import {useStrapiDataWithQuery} from "../strapi/useStrapiData.ts";
import {ExtractDialects} from "../strapi/strapiDataExtractor.ts";
import {useTranslation} from "react-i18next";

export const DialectsPage = () => {
    const {t} = useTranslation();
    const {data, isLoading, error} = useStrapiDataWithQuery(t('dialectsQuery'), ExtractDialects)

    if (isLoading) {
        return <Text>Loading data...</Text>;
    }

    if (error) {
        return <Text>Error fetching data: {error.message}</Text>;
    }

    if (data) {
        console.log(data[0])
    }
    return (
        <Box>
            <Text fontSize="60px" paddingLeft="40px"> Dialects </Text>
            <Text fontSize="16px" paddingLeft="40px" maxWidth="900" paddingRight="40px" paddingBottom="60px"
            >
                {t('dialectsText')}
            </Text>
            {data && (data.map((datum) => (
                <Dialect dialect={datum}/>
            )))}
        </Box>
    );
};