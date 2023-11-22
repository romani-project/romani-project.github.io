import {
    Accordion,
    AccordionItem,
    Box,
    Flex,
    AccordionButton,
    AccordionIcon, Text, useMediaQuery,
} from '@chakra-ui/react';

export const CustomAccordion = ({title, children}) => {
    const [isMobile] = useMediaQuery("(max-width: 1200px)");


    return (
        <Accordion allowToggle width="100%">
            <AccordionItem>
                <AccordionButton as={Flex} direction="row" borderBottom="1px solid black" width="100%">
                    <Box flex="1" textAlign="left" marginLeft={isMobile ? 'var(--content-margin-left-mobile)' : 'var(--content-margin-left)'}>
                        <Text
                            marginY={0}
                            marginTop={isMobile ? 'var(--padding-content-mobile)' : 'var(--padding-content)'}
                            marginBottom={isMobile ? 'var(--padding-content-mobile)' : 'var(--padding-content)'}
                            fontSize={isMobile ? "var(--section-title-size-mobile)" : "var(--section-title-size)"}
                        >
                            {title}
                        </Text>
                    </Box>
                    <AccordionIcon
                        fontSize="var(--accordion-icon-size)"
                        marginRight={isMobile ? "var(--accordion-icon-margin-right-mobile)" : "var(--accordion-icon-margin-right)"}
                    />
                </AccordionButton>
                {children}
            </AccordionItem>
        </Accordion>
    );
};

