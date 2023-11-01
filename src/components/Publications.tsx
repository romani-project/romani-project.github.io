import {
    Accordion,
    AccordionButton,
    AccordionIcon,
    AccordionItem,
    AccordionPanel,
    Box,
    Flex,
    Link,
    Spacer,
    Text, useMediaQuery
} from "@chakra-ui/react";
import {IPublicationsProps} from "../interfaces/IPublicationBook.ts";

export const Publications = ({books, title}: IPublicationsProps) => {
    const [isMobile] = useMediaQuery('(max-width: 750px)');

    console.log(books)
    return (<Accordion allowToggle width="100%">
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
                        direction={isMobile ? "column" : "row"}
                        alignItems="left"
                        borderTop="1px solid #E2E8F0"
                    >
                        <Box flex={1} maxWidth="650px">
                            <Text fontWeight="bold">{item.Author || item.Authors}</Text>
                            {item.PdfLinks && item.PdfLinks.length > 0 ? (<>
                                <Link href={item.PdfLinks[0]} isExternal color="lightblue">
                                    {item.Title}
                                </Link>
                                {item.PdfLinks.length > 1 && (<Box mt={2}>
                                    <Link href={item.PdfLinks[1]} isExternal color="lightblue">
                                        {`${item.Title}_deu`}
                                    </Link>
                                </Box>)}
                            </>) : item.URL ? (<Link href={item.URL} isExternal color="lightblue">
                                {item.Title}
                            </Link>) : (<Text>{item.Title}</Text>)}
                        </Box>
                        <Spacer/>
                        <Box flex={1}>
                            {isMobile ? (
                                <Text>
                                    {item.Year}
                                    {item.Place && ` - ${item.Place}`}
                                    {item.Publisher && `: ${item.Publisher}`}
                                    {item.AnthologyJournal && ` - ${item.AnthologyJournal}`}
                                    {item.Pages && ` (${item.Pages})`}
                                </Text>
                            ) : (
                                <>
                                    <Text>{item.Year}</Text>
                                    <Text>
                                        {item.Place}
                                        {item.Publisher && ` ${item.Publisher}`}
                                        {item.AnthologyJournal}
                                        {item.Pages && ` (${item.Pages})`}
                                    </Text>

                                </>
                            )}
                        </Box>
                    </Flex>
                </AccordionPanel>

            ))}

        </AccordionItem>
    </Accordion>);
};