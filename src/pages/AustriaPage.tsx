import {Box, Text, useMediaQuery} from '@chakra-ui/react';
import {ContentBlock} from "../components/ContentBlock.tsx";
import {useStrapiDataWithQuery} from '../strapi/useStrapiData.ts';
import {useTranslation} from "react-i18next";
import {ExtractContenBlock} from "../strapi/strapiDataExtractor.ts";


export const AustriaPage = () => {
    const [isMobile] = useMediaQuery("(max-width: 750px)");
    const {t} = useTranslation();
    const {data, isLoading, error} = useStrapiDataWithQuery(t('austriaQuery'), ExtractContenBlock)

    if (isLoading) {
        return <Text>Loading data...</Text>;
    }

    if (error) {
        return <Text>Error fetching data: {error.message}</Text>;
    }

    return (
        <Box>
            <Text
                fontSize="var(--page-title-size)"
                marginLeft={isMobile ? 'var(--content-margin-left-mobile)' : 'var(--content-margin-left)'}
            >
                {t('romaniAustria')}
            </Text>
            <Text
                fontSize='var(--font-size)'
                marginLeft={isMobile ? 'var(--content-margin-left-mobile)' : 'var(--content-margin-left)'}
                maxWidth='var(--page-max-width)'
                paddingRight='var(--page-padding-right)'
                paddingBottom='var(--page-padding-bottom)'
            >
                {t('austriaText')}
            </Text>

            {data && data.map((item, index) => (
                <ContentBlock
                    key={index}
                    headerContent={item.TextTitle}
                    textContent={item.TextDescription}
                    downloadLink={item.pdfUrl}
                />
            ))}
        </Box>
    );
};