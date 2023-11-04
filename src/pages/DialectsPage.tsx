import {Box, Text} from "@chakra-ui/react";
import {Dialect} from "../components/Dialect.tsx";
import {CustomAccordion} from "../components/CustomAccordion.tsx";
import useStrapiData from "../strapi/useStrapiData.ts";
import {EndpointTypes} from "../strapi/strapiConsts.ts";
import {IDialect} from "../interfaces/IDialect.ts";

export const DialectsPage = () => {
    const {data, isLoading, error} = useStrapiData(EndpointTypes.RomaniDialetcsEnglish);

    if (isLoading) {
        return <Text>Loading data...</Text>;
    }

    if (error) {
        return <Text>Error fetching data: {error.message}</Text>;
    }

    if(data)
    {
        console.log(data[0])
    }
    return (
        <Box>
            <Text fontSize="60px" paddingLeft="40px"> Dialects </Text>
            <Text fontSize="16px" paddingLeft="40px" maxWidth="900" paddingRight="40px" paddingBottom="60px"
            >
                Da Roma an den Rand der Gesellschaft gedrängt wurden und immer noch werden, ist Wissen über die
                Geschichte der Roma in der breiten Öffentlichkeit nicht vorhanden. Die nachstehend aufgeführten
                Factsheets, die in Kooperation mit dem Roma Support Team des Europarats produziert wurden, behandeln die
                wichtigsten Phasen und Ereignisse der Geschichte der Roma.
            </Text>
            {data && (data.map((datum) => (
                <Dialect dialect={datum}/>
            )))}
        </Box>
    );
};