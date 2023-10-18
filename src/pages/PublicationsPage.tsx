import {Box, Text} from "@chakra-ui/react";
import {Publications} from "../components/Publications.tsx";

export const PublicationsPage = () => {
    return (
        <Box>
            <Text fontSize="60px" paddingLeft="40px"> Publications </Text>
            <Text fontSize="16px" paddingLeft="40px" maxWidth="900" paddingRight="40px" paddingBottom="60px"
            >
                Da Roma an den Rand der Gesellschaft gedrängt wurden und immer noch werden, ist Wissen über die Geschichte der Roma in der breiten Öffentlichkeit nicht vorhanden. Die nachstehend aufgeführten Factsheets, die in Kooperation mit dem Roma Support Team des Europarats produziert wurden, behandeln die wichtigsten Phasen und Ereignisse der Geschichte der Roma.
            </Text>
            <Publications></Publications>
            <Publications></Publications>
            <Publications></Publications>
        </Box>
    );
};