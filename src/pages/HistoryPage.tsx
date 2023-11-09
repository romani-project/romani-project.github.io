import {Box, Text, useMediaQuery} from '@chakra-ui/react';
import {ContentBlockAccordion} from "../components/ContentBlockAccordion.tsx";
import {useStrapiDataWithQuery} from "../strapi/useStrapiData.ts";
import {useTranslation} from "react-i18next";
import {ExtractContentBlockAccordion} from "../strapi/strapiDataExtractor.ts";

export const HistoryPage = () => {
    const [isMobile] = useMediaQuery("(max-width: 750px)");
    const {t} = useTranslation();
    const {data, isLoading, error} = useStrapiDataWithQuery(t('historyQuery'), ExtractContentBlockAccordion)
    if (isLoading) {
        return <Text>Loading data...</Text>;
    }

    if (error) {
        return <Text>Error fetching data: {error.message}</Text>;
    }
    return (
        <Box>
            <Text
                fontSize="60px"
                marginLeft={isMobile ? 'var(--content-margin-left-mobile)' : 'var(--content-margin-left)'}
            >
                {t('romaniHistory')}
            </Text>
            <Text
                marginLeft={isMobile ? 'var(--content-margin-left-mobile)' : 'var(--content-margin-left)'}
                maxWidth="900" paddingRight="40px"
                paddingBottom="60px">
                {t('historyText')}
            </Text>

            {data && data.map((item) => (
                <ContentBlockAccordion
                    Title={item.Title}
                    Info={item.Info}
                    PdfData={item.PdfData} // Empty object signifies no PDFs
                />
            ))}

        </Box>
    );
};