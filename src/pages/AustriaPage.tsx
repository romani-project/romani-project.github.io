import {Box, Text, useMediaQuery} from '@chakra-ui/react';
import {ContentBlock} from "../components/ContentBlock.tsx";
import {useStrapiDataWithQuery} from '../strapi/useStrapiData.ts';
import {useTranslation} from "react-i18next";
import {ExtractContenBlock} from "../strapi/strapiDataExtractor.ts";


export const AustriaPage = () => {
    const [isMobile] = useMediaQuery("(max-width: 966px)");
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
                fontSize={isMobile ? 'var(--page-title-size-mobile)' : 'var(--page-title-size)'}
                marginLeft={isMobile ? 'var(--content-margin-left-mobile)' : 'var(--content-margin-left)'}
                marginY={isMobile ? '10' : '40'}
            >
                {t('romaniAustria')}
            </Text>
            <Text
                fontSize={isMobile ? 'var(--font-size)' : 'var(--font-size-page-text)'}
                marginLeft={isMobile ? 'var(--content-margin-left-mobile)' : 'var(--content-margin-left)'}
                maxWidth='var(--page-max-width)'
                paddingRight='var(--page-padding-right)'
                paddingBottom={isMobile ? 'var(--page-padding-bottom-mobile)' : 'var(--page-padding-bottom)'}
            >
                {t('austriaText')}
            </Text>

            <Box borderTop={"1px solid black"}>
                {data && data.map((item, index) => (
                    <ContentBlock
                        key={index}
                        headerContent={item.TextTitle}
                        textContent={item.TextDescription}
                        downloadLink={item.pdfUrl}
                    />
                ))}
            </Box>
        </Box>
    );
};