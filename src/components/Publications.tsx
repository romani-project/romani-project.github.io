import {
    Flex,
    Box,
    Accordion,
    AccordionItem,
    AccordionPanel,
    Divider,
    AccordionButton,
    AccordionIcon
} from "@chakra-ui/react";

export const Publications = (foo) => {
    return (
        <Accordion allowToggle width="100%">
            <AccordionItem>
                <Flex direction="row" borderTop="2px solid black">
                    <Box flex="1">
                        <h1>DAS IST EIN HEADER</h1>
                    </Box>

                    <AccordionButton maxWidth="60px" minWidth="60px" border="0" background="white">
                        <AccordionIcon fontSize="60px"/>
                    </AccordionButton>

                </Flex>
                <AccordionPanel pb={4}>
                    <Divider my={25}/>
                    <p>TODO: Render Publication and whatever child compoennts</p>
                </AccordionPanel>
            </AccordionItem>
        </Accordion>
    );
};