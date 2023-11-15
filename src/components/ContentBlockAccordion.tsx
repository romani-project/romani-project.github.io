import {
    Flex,
    Text,
    Box,
    useMediaQuery,
    Divider,
    Accordion,
    AccordionItem,
    AccordionButton,
    AccordionPanel,
    AccordionIcon, List, ListItem, Link, Image,
} from '@chakra-ui/react';
import {IContentBlockAccordionBlocks} from "../interfaces/IContentBlockAccordion.ts";
import pdfLinkIcon from "../assets/RP_Icon_PDF-Blau.svg";

export const ContentBlockAccordion = (props: IContentBlockAccordionBlocks) => {
    const [isMobile] = useMediaQuery("(max-width: 750px)");

    const renderPdfList = () => {
        if (Object.keys(props.PdfData).length === 0) {
            return <p>No PDFs available</p>;
        }

        return (
            <List borderTop="1px solid #E2E8F0" padding="0">
                {Object.entries(props.PdfData).map(([key, {name, link}]) => (
                    <>
                        <ListItem key={key} borderTop="1px solid #E2E8F0" margin="0">
                            <Link
                                href={link}
                                isExternal
                                display={'flex'}
                                alignItems={'center'}
                                marginLeft={isMobile ? 'var(--content-margin-left-mobile)' : 'var(--content-margin-left)'}

                            >
                                <Text
                                    color={'var(--romani-blue)'}
                                    fontSize={18}
                                >
                                    {name}
                                </Text>
                                <Image
                                    src={pdfLinkIcon}
                                    alt="Icon"
                                    width={50}
                                    height={50}
                                /> </Link>
                        </ListItem>
                    </>
                ))}
            </List>
        );
    }


    const renderDesktopLayout = () => {
        return (
            <AccordionButton
                as={Flex}
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                borderTop="1px solid black"
                width="100%"
                bgColor={"green"}
            >
                <Box flex="1">
                    <Text
                        marginY={0}
                        marginTop={isMobile ? 'var(--padding-content-mobile)' : 'var(--padding-content)'}
                        marginBottom={isMobile ? 'var(--padding-content-mobile)' : 'var(--padding-content)'}
                        fontSize={isMobile ? "var(--section-title-size-mobile)" : "var(--section-title-size)"}
                        marginLeft={isMobile ? 'var(--content-margin-left-mobile)' : 'var(--content-margin-left)'}
                    >
                        {props.Title}
                    </Text>
                </Box>
                <Box
                    flex="1"
                    minWidth="200px"
                >
                    <Text
                        marginY={0}
                        marginTop={isMobile ? 'var(--padding-content-mobile)' : 'var(--padding-content)'}
                        marginBottom={isMobile ? 'var(--padding-content-mobile)' : 'var(--padding-content)'}
                        maxWidth="450px"
                    >
                        {props.Info}
                    </Text>
                </Box>
                <AccordionIcon
                    fontSize="var(--accordion-icon-size)"
                    marginRight={isMobile ? "var(--accordion-icon-margin-right-mobile)" : "var(--accordion-icon-margin-right)"}
                />
            </AccordionButton>
        );
    };

    const renderMobileLayout = () => {
        return (
            // Wrap the entire header in the AccordionButton
            <AccordionButton
                as={Flex}
                direction="column"
                borderTop="1px solid black"
                width="100%"
            >
                <Flex
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    width="100%"
                >
                    <Text
                        marginY={0}
                        marginTop={isMobile ? 'var(--padding-content-mobile)' : 'var(--padding-content)'}
                        marginBottom={isMobile ? 'var(--padding-content-mobile)' : 'var(--padding-content)'}
                        fontSize='var(--section-title-size-mobile)'
                        marginLeft='var(--content-margin-left-mobile)'
                    >
                        {props.Title}
                    </Text>
                    <AccordionIcon fontSize="60px"/>
                </Flex>
                <Box my={2} >
                    <Text
                        marginY={0}
                        marginTop={isMobile ? 'var(--padding-content-mobile)' : 'var(--padding-content)'}
                        marginBottom={isMobile ? 'var(--padding-content-mobile)' : 'var(--padding-content)'}
                        marginLeft='var(--content-margin-left-mobile)'
                    >
                        {props.Info}
                    </Text>
                </Box>
            </AccordionButton>
        );
    };


    return (
        <Accordion allowToggle width="100%">
            <AccordionItem>
                {isMobile ? renderMobileLayout() : renderDesktopLayout()}
                <AccordionPanel pb={4}>
                    <Divider my={25}/>
                    {renderPdfList()}
                </AccordionPanel>
            </AccordionItem>
        </Accordion>
    );
};