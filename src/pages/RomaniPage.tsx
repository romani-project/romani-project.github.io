import {Box, Text, useMediaQuery} from '@chakra-ui/react';
import {ContentBlock} from "../components/ContentBlock.tsx";
import {useTranslation} from "react-i18next";
import {useStrapiDataWithQuery} from "../strapi/useStrapiData.ts";
import {ExtractContenBlock} from "../strapi/strapiDataExtractor.ts";

export const RomaniPage = () => {
    const [isMobile] = useMediaQuery("(max-width: 1200px)")
    const {t} = useTranslation();
    const {data, isLoading, error} = useStrapiDataWithQuery(t('languageQuery'), ExtractContenBlock)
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
                {t("languageTitle")}
            </Text>
            <Text
                fontSize={isMobile ? 'var(--font-size)' : 'var(--font-size-page-text)'}
                marginLeft={isMobile ? 'var(--content-margin-left-mobile)' : 'var(--content-margin-left)'}
                maxWidth='var(--page-max-width)'
                paddingRight='var(--page-padding-right)'
                paddingBottom={isMobile ? 'var(--page-padding-bottom-mobile)' : 'var(--page-padding-bottom)'}
            >
                {t("languageText")}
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