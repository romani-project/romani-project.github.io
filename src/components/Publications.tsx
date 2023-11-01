import {
    Flex,
    Box,
    Accordion,
    AccordionItem,
    AccordionPanel,
    Divider,
    AccordionButton,
    Text,
    Spacer,
    AccordionIcon
} from "@chakra-ui/react";
import {IPublicationsProps} from "../interfaces/IPublicationBook.ts";

export const Publications = ({books, title}: IPublicationsProps) => {
    return (
        <Accordion allowToggle width="100%">
            <AccordionItem>
                <Flex direction="row" borderTop="2px solid black">
                    <Box flex="1" marginLeft={30}>
                        <h1>{title}</h1>
                    </Box>

                    <AccordionButton maxWidth="60px" minWidth="60px" border="0" background="white">
                        <AccordionIcon fontSize="60px"/>
                    </AccordionButton>

                </Flex>
                {books.map((item) => (

                    <AccordionPanel pb={4} marginLeft={30} marginRight={30}>
                        <Flex
                            direction="row"
                            alignItems="center"
                            borderTop="1px solid #E2E8F0"
                        >
                            <Box flex={1} maxWidth={"650px"}>
                                <Text>{item.Author}</Text>
                                <Text>{item.Title}</Text>
                                <Text>{item.Url}</Text>
                            </Box>
                            <Spacer/>
                            <Box flex={1}>
                                <Text>{item.Year}</Text>
                                <Text>{item.Place}</Text>
                                <Text>{item.PublishingHouse}</Text>
                            </Box>
                        </Flex>
                    </AccordionPanel>

                ))}

            </AccordionItem>
        </Accordion>
    );
};