import {Box, Heading, Text} from '@chakra-ui/react';
import {RomaHistory} from "../components/RomaHistory";

export const HistoryPage = () => {
    return (
        <Box>
            <Text fontSize="60px" paddingLeft="40px"> Romani History </Text>
            <Text fontSize="16px" paddingLeft="40px" maxWidth="900" paddingRight="40px" paddingBottom="60px"
            >
                Da Roma an den Rand der Gesellschaft gedrängt wurden und immer noch werden, ist Wissen über die Geschichte der Roma in der breiten Öffentlichkeit nicht vorhanden. Die nachstehend aufgeführten Factsheets, die in Kooperation mit dem Roma Support Team des Europarats produziert wurden, behandeln die wichtigsten Phasen und Ereignisse der Geschichte der Roma.
            </Text>
            <RomaHistory
                headerContent="Romani Long Text Europas Bla"
                textContent="...befasst sich mit der genetischen Zugehörig- keit sowie der Wissenschafts-
                und Sprach-geschichte des Romani und der Romani-Linguistik."
                downloadLink="https://google.com">
            </RomaHistory>
        </Box>
    );
};