import {Box, Text, useMediaQuery} from '@chakra-ui/react';
import {ContentBlock} from "../components/ContentBlock.tsx";
import {useTranslation} from "react-i18next";
import {useStrapiDataWithQuery} from "../strapi/useStrapiData.ts";
import {ExtractContenBlock} from "../strapi/strapiDataExtractor.ts";

export const RomaniPage = () => {
    const [isMobile] = useMediaQuery("(max-width: 750px)");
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
                fontSize="60px"
                paddingLeft="40px"
                marginY={isMobile ? "15px" : "40px"}
            >
                {t("languageTitle")}
            </Text>
            <Text
                fontSize="16px"
                paddingLeft="40px"
                maxWidth="900"
                paddingRight="40px"
                paddingBottom="60px">
                {t("languageText")}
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