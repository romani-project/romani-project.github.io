import {
    Accordion,
    AccordionItem,
    Box,
    Flex,
    AccordionButton,
    AccordionIcon,
} from '@chakra-ui/react';

export const CustomAccordion = ({ title, children }) => {
    return (
        <Accordion allowToggle width="100%">
            <AccordionItem>
                <Flex direction="row" borderTop="2px solid black">
                    <Box flex="1" marginLeft={30}>
                        <h1>{title}</h1>
                    </Box>
                    <AccordionButton maxWidth="60px" minWidth="60px" border="0" background="white">
                        <AccordionIcon fontSize="60px" />
                    </AccordionButton>
                </Flex>
                {children}
            </AccordionItem>
        </Accordion>
    );
};