import {
    Flex,
    Text,
    Box,
    useMediaQuery,
    Accordion,
    AccordionItem,
    AccordionButton,
    AccordionPanel,
    AccordionIcon,
} from '@chakra-ui/react';

export const RomaHistory = ({ headerContent, textContent }) => {
    const [isMobile] = useMediaQuery('(max-width: 750px)');

    return (
        <Flex
            direction="column"
            paddingLeft="40px"
            paddingRight="40px"
            borderTop="solid black 2px"
            wrap="wrap"
        >
            <Accordion allowToggle width="100%">
                <AccordionItem>
                    {/* This Flex now contains the AccordionButton, positioned alongside the header and text content */}
                    <Flex
                        direction={isMobile ? 'column' : 'row'}
                        alignItems="center"
                        justifyContent="space-between"
                        marginBottom={4} // for spacing between this row and the AccordionPanel
                    >
                        <Box flex="1" minWidth={isMobile ? 'auto' : '200px'}>
                            <Text marginY={0} marginTop="25px" marginBottom="25px" fontSize={isMobile ? '35px' : '45px'}>
                                {headerContent}
                            </Text>
                        </Box>

                        <Box flex="1" minWidth="200px">
                            <Text fontSize="16px" maxWidth={isMobile ? '350px' : '450px'}>
                                {textContent}
                            </Text>
                        </Box>

                        {/* AccordionButton is now part of the main content row */}
                        <AccordionButton maxWidth="60px" minWidth="60px">
                            <Box>
                                <AccordionIcon fontSize="45px"/> {/* added margin for spacing */}
                            </Box>
                        </AccordionButton>
                    </Flex>

                    {/* AccordionPanel is now below the main content row */}
                    <AccordionPanel pb={4}>
                        Here is some random text that will be displayed when the accordion is expanded. You can replace this text with anything you want.
                    </AccordionPanel>
                </AccordionItem>
            </Accordion>
        </Flex>
    );
};
