import {Box, Text} from "@chakra-ui/react";
import {Publications} from "../components/Publications.tsx";
import {useStrapiDataWithQuery} from "../strapi/useStrapiData.ts";
import {useTranslation} from "react-i18next";
import {ExtractPublicationsBook} from "../strapi/strapiDataExtractor.ts";

export const PublicationsPage = () => {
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
            <Text fontSize="60px" paddingLeft="40px"> Publications </Text>
            <Text fontSize="16px" paddingLeft="40px" maxWidth="900" paddingRight="40px" paddingBottom="60px"
            >
                Da Roma an den Rand der Gesellschaft gedrängt wurden und immer noch werden, ist Wissen über die
                Geschichte der Roma in der breiten Öffentlichkeit nicht vorhanden. Die nachstehend aufgeführten
                Factsheets, die in Kooperation mit dem Roma Support Team des Europarats produziert wurden, behandeln die
                wichtigsten Phasen und Ereignisse der Geschichte der Roma.
            </Text>

            {data && (
                <Publications
                    title="Text volumes"
                    books={data[0]}
                />
            )}

            {data && (
                <Publications
                    title="Books"
                    books={data[1]}
                />
            )}

            {data && (
                <Publications
                    title="Papers"
                    books={data[2]}
                />
            )}

            {data && (
                <Publications
                    title="Working Papers"
                    books={data[3]}
                />
            )}

            {data && (
                <Publications
                    title="University Publications"
                    books={data[4]}
                />
            )}

        </Box>
    );
};