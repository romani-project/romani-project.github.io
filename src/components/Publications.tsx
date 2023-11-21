import {AccordionPanel, Box, Flex, Link, Spacer, Text, useMediaQuery} from "@chakra-ui/react";
import {IPublicationsProps} from "../interfaces/IPublicationBook.ts";
import {CustomAccordion} from "./CustomAccordion.tsx";

export const Publications = ({books, title}: IPublicationsProps) => {
    const [isMobile] = useMediaQuery('(max-width: 750px)');

    return (
        <CustomAccordion title={title}>
            {books.map((item) => (
                <AccordionPanel pb={4}>
                    <Flex
                        direction={isMobile ? "column" : "row"}
                        alignItems="left"
                        borderTop="1px solid #E2E8F0"
                    >
                        <Box flex={1}
                             maxWidth="650px"
                             marginLeft={isMobile ? 'var(--content-margin-left-mobile)' : 'var(--content-margin-left)'}
                        >
                            <Text
                                fontWeight="bold"
                            >
                                {item.Author || item.Authors}
                            </Text>
                            {item.PdfLinks && item.PdfLinks.length > 0 ? (<>
                                <Link href={item.PdfLinks[0]} isExternal color="var(--romani-blue)">
                                    {item.Title}
                                </Link>
                                {item.PdfLinks.length > 1 && (<Box mt={2}>
                                    <Link href={item.PdfLinks[1]} isExternal color="var(--romani-blue)">
                                        {`${item.Title}_deu`}
                                    </Link>
                                </Box>)}
                            </>) : item.URL ? (<Link href={item.URL} isExternal color="var(--romani-blue)">
                                {item.Title}
                            </Link>) : (<Text>{item.Title}</Text>)}
                            <Box h={17}></Box>
                        </Box>
                        <Spacer/>
                        <Box
                            flex={1}
                            marginLeft={isMobile ? 'var(--content-margin-left-mobile)' : 'var(--content-margin-left)'}>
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
        </CustomAccordion>
    );
};