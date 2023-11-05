import {Box, Text} from '@chakra-ui/react';
import {ContentBlock} from "../components/ContentBlock.tsx";
import {useStrapiDataWithQuery} from '../strapi/useStrapiData.ts';
import {useTranslation} from "react-i18next";
import {ExtractContenBlock} from "../strapi/strapiDataExtractor.ts";


export const AustriaPage = () => {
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
            <Text fontSize="60px" paddingLeft="40px"> Romani Austria </Text>
            <Text fontSize="16px" paddingLeft="40px" maxWidth="900" paddingRight="40px" paddingBottom="60px"
            >
                Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source. Lorem Ipsum comes from sections 1.10.32 and 1.10.33 of "de Finibus Bonorum et Malorum" (The Extremes of Good and Evil) by Cicero, written in 45 BC. This book is a treatise on the theory of ethics, very popular during the Renaissance. The first line of Lorem Ipsum, "Lorem ipsum dolor sit amet..", comes from a line in section 1.10.32.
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