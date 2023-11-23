import {Box, Text, useMediaQuery} from '@chakra-ui/react';
import {ContentBlockAccordion} from "../components/ContentBlockAccordion.tsx";
import {useStrapiDataWithQuery} from "../strapi/useStrapiData.ts";
import {ExtractContentBlockAccordion} from "../strapi/strapiDataExtractor.ts";
import {useTranslation} from "react-i18next";

export const CulturePage = () => {
    const [isMobile] = useMediaQuery("(max-width: 966px)");
    const {t} = useTranslation();
    const {data, isLoading, error} = useStrapiDataWithQuery(t('cultureQuery'), ExtractContentBlockAccordion)
    if (isLoading) {
        return <Text>Loading data...</Text>;
    }

    if (error) {
        return <Text>Error fetching data: {error.message}</Text>;
    }
    return (
        <Box>
            <Text
                fontSize={isMobile ? 'var(--page-title-size-mobile)' : 'var(--page-title-size)'}
                marginLeft={isMobile ? 'var(--content-margin-left-mobile)' : 'var(--content-margin-left)'}
                marginY={isMobile ? '10' : '40'}
            >
                {t('romaniCulture')}
            </Text>
            <Text
                marginLeft={isMobile ? 'var(--content-margin-left-mobile)' : 'var(--content-margin-left)'}
                fontSize={isMobile ? 'var(--font-size)' : 'var(--font-size-page-text)'}
                maxWidth="900"
                paddingRight="40px"
                paddingBottom={isMobile ? 'var(--page-padding-bottom-mobile)' : 'var(--page-padding-bottom)'}
            >
                {t('cultureText')}
            </Text>
            <Box borderBottom={"1px solid black"}>
                {data && data.map((item) => (
                    <ContentBlockAccordion
                        Title={item.Title}
                        Info={item.Info}
                        PdfData={item.PdfData} // Empty object signifies no PDFs
                    />
                ))}
            </Box>
        </Box>
    );
};