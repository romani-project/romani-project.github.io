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
    AccordionIcon, List, ListItem, Link,
} from '@chakra-ui/react';
import {DownloadIcon} from "@chakra-ui/icons";
import {IContentBlockAccordionBlocks} from "../interfaces/IContentBlockAccordion.ts";

export const ContentBlockAccordion = (props: IContentBlockAccordionBlocks) => {
    const [isMobile] = useMediaQuery('(max-width: 750px)');

    const renderPdfList = () => {
        if (Object.keys(props.PdfData).length === 0) {
            return <p>No PDFs available</p>;
        }

        return (
            <List borderTop="1px solid #E2E8F0" padding="0">
                {Object.entries(props.PdfData).map(([key, {name, link}]) => (
                    <>
                        <ListItem key={key} borderTop="1px solid #E2E8F0" margin="0">
                            <Link href={link} isExternal>
                                <DownloadIcon boxSize={24} paddingRight="15px" padding="35px"/>
                            </Link>
                            <Link href={link} isExternal>
                                {name}
                            </Link>
                        </ListItem>
                    </>
                ))}
            </List>
        );
    }


    const renderDesktopLayout = () => {
        return (
            <Flex
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                borderTop="2px solid black"
            >
                <Box flex="1">
                    <Text fontSize="45px" marginLeft="30px">
                        {props.Title}
                    </Text>
                </Box>
                <Box flex="1" minWidth="200px">
                    <Text
                        fontSize="16px"
                        maxWidth="450px"
                    >
                        {props.Info}
                    </Text>
                </Box>
                <AccordionButton maxWidth="60px" minWidth="60px" border="0" background="white">
                    <AccordionIcon fontSize="60px"/>
                </AccordionButton>
            </Flex>
        );
    };

    const renderMobileLayout = () => {
        return (
            <Flex
                direction="column"
                borderTop="2px solid black"
                width="100%"
            >
                <Flex
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    width="100%"
                >
                    <Text fontSize="35px" marginLeft="30px">
                        {props.Title}
                    </Text>
                    <AccordionButton maxWidth="60px" minWidth="60px" border="0" background="white">
                        <AccordionIcon fontSize="60px"/>
                    </AccordionButton>
                </Flex>
                <Box my={2} maxWidth="350px" marginLeft="30px" width="100%">
                    <Text fontSize="16px">{props.Info}</Text>
                </Box>
            </Flex>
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