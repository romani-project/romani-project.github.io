import {Flex, Text, Box, Link, useMediaQuery} from '@chakra-ui/react';
import {DownloadIcon} from '@chakra-ui/icons';

export const ContentBlock = ({headerContent: title, textContent: info, downloadLink: pdfLink}) => {

    const [isMobile] = useMediaQuery("(max-width: 750px)");

    return (
        <Flex
            direction={isMobile ? "column" : "row"}
            alignItems={isMobile ? 'left' : "center"}
            justifyContent='space-between'
            paddingLeft="40px"
            paddingRight="40px"
            borderTop='solid black 2px'
            wrap="wrap"
        >
            <Box
                flex="1"
                minWidth={isMobile ? "auto" : "200px"}
            >
                <Text
                    marginY={0}
                    marginTop="25px"
                    marginBottom="25px"
                    fontSize={isMobile ? "35px" : "45px"}
                >
                    {title}
                </Text>
            </Box>

            {isMobile && (
                <Flex
                    direction="row"
                    alignItems='center'
                >
                    <Box flex="1">
                        <Text
                            fontSize="16px"
                            maxWidth="350px"
                        >
                            {info}
                        </Text>
                    </Box>
                    <Box>
                        <Link href={pdfLink} isExternal>
                            <DownloadIcon boxSize={24}/>
                        </Link>
                    </Box>
                </Flex>
            )}
            {!isMobile && (
                <>
                    <Box flex="1" minWidth="200px">
                        <Text
                            fontSize="16px"
                            maxWidth="450px"
                        >
                            {info}
                        </Text>
                    </Box>
                    <Box>
                        <Link href={pdfLink} isExternal>
                            <DownloadIcon boxSize={24}/>
                        </Link>
                    </Box>
                </>
            )}
        </Flex>
    );
};
