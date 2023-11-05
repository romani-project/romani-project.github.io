import {Box, Text} from '@chakra-ui/react';
import {ContentBlockAccordion} from "../components/ContentBlockAccordion.tsx";
import {useStrapiDataWithQuery} from "../strapi/useStrapiData.ts";
import {ExtractContenBlock, ExtractContentBlockAccordion} from "../strapi/strapiDataExtractor.ts";
import {useTranslation} from "react-i18next";

export const CulturePage = () => {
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
            <Text fontSize="60px" paddingLeft="40px"> Romani Kulture </Text>
            <Text fontSize="16px" paddingLeft="40px" maxWidth="900" paddingRight="40px" paddingBottom="60px"
            >
                {t('cultureText')}
            </Text>
            {data && data.map((item, index) => (
                <ContentBlockAccordion
                    Title={item.Title}
                    Info={item.Info}
                    PdfData={item.PdfData} // Empty object signifies no PDFs
                />
            ))}


        </Box>
    );
};