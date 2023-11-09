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

    return (
        <Box>
            <Text
                fontSize='var(--page-title-size)'
                paddingLeft='var(--page-padding-left)'
            >
                {t('dialectsTitle')}
            </Text>
            <Text
                fontSize='var(--font-size)'
                paddingLeft='var(--page-padding-left)'
                maxWidth='var(--page-max-width)'
                paddingRight='var(--page-padding-right)'
                paddingBottom='var(--page-padding-bottom)'
            >
                {t('dialectsText')}
            </Text>
            {data && (data.map((datum) => (
                <Dialect dialect={datum}/>
            )))}
        </Box>
    );
};