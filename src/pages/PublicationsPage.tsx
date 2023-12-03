import {Box, Text, useMediaQuery} from "@chakra-ui/react";
import {Publications} from "../components/Publications.tsx";
import {useStrapiDataWithQuery} from "../strapi/useStrapiData.ts";
import {useTranslation} from "react-i18next";
import {ExtractPublicationsBook} from "../strapi/strapiDataExtractor.ts";

export const PublicationsPage = () => {
    const [isMobile] = useMediaQuery("(max-width: 966px)");
    const {t} = useTranslation();
    const {data, isLoading, error} = useStrapiDataWithQuery(t('publicationQuery'), ExtractPublicationsBook)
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
                {t('romaniPublications')}
            </Text>
            <Text
                fontSize={isMobile ? 'var(--font-size)' : 'var(--font-size-page-text)'}
                marginLeft={isMobile ? 'var(--content-margin-left-mobile)' : 'var(--content-margin-left)'}
                maxWidth="900"
                paddingRight="40px"
                paddingBottom={isMobile ? 'var(--page-padding-bottom-mobile)' : 'var(--page-padding-bottom)'}
            >
                {t('publicationText')}
            </Text>
            <Box borderBottom={"1px solid black"}>
                {data && (
                    <Publications
                        title={t('pubText')}
                        books={data[0]}
                    />
                )}

                {data && (
                    <Publications
                        title={t('pubBooks')}
                        books={data[1]}
                    />
                )}

                {data && (
                    <Publications
                        title={t('pubPapers')}
                        books={data[2]}
                    />
                )}

                {data && (
                    <Publications
                        title={t('pubWorkingPapers')}
                        books={data[3]}
                    />
                )}

                {data && (
                    <Publications
                        title={t('pubPublications')}
                        books={data[4]}
                    />
                )}
            </Box>
        </Box>
    );
};