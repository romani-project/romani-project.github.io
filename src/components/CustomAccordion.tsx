import {
    Accordion,
    AccordionItem,
    Box,
    Flex,
    AccordionButton,
    AccordionIcon,
} from '@chakra-ui/react';

export const CustomAccordion = ({title, children}) => {
    return (
        <Accordion allowToggle width="100%">
            <AccordionItem>
                <AccordionButton as={Flex} direction="row" borderTop="2px solid black" width="100%">
                    <Box flex="1" textAlign="left" marginLeft={30}>
                        <h1>{title}</h1>
                    </Box>
                    <AccordionIcon fontSize="60px"/>
                </AccordionButton>
                {children}
            </AccordionItem>
        </Accordion>
    );
};

