import {Box, Text} from '@chakra-ui/react';
import {ContentBlockAccordion} from "../components/ContentBlockAccordion.tsx";
import useStrapiData from "../strapi/useStrapiData.ts";
import {EndpointTypes} from "../strapi/strapiConsts.ts";

export const HistoryPage = () => {
    const {data, isLoading, error} = useStrapiData(EndpointTypes.RomaniHistoryGerman);
    if (isLoading) {
        return <Text>Loading data...</Text>;
    }

    if (error) {
        return <Text>Error fetching data: {error.message}</Text>;
    }
    return (
        <Box>
            <Text fontSize="60px" paddingLeft="40px"> Romani History </Text>
            <Text fontSize="16px" paddingLeft="40px" maxWidth="900" paddingRight="40px" paddingBottom="60px">
                Da Roma an den Rand der Gesellschaft gedrängt wurden und immer noch werden, ist Wissen über die
                Geschichte der Roma in der breiten Öffentlichkeit nicht vorhanden. Die nachstehend aufgeführten
                Factsheets, die in Kooperation mit dem Roma Support Team des Europarats produziert wurden, behandeln die
                wichtigsten Phasen und Ereignisse der Geschichte der Roma.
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