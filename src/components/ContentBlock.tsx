import {Box, Flex, Image, Text, useMediaQuery} from '@chakra-ui/react';
import pdfLinkIcon from '../assets/RP_Icon_PDF-Blau.svg';
import {ArchiveLink} from './ArchiveLink';

// @ts-ignore
export const ContentBlock = ({headerContent: title, textContent: info, downloadLink: pdfLink}) => {

    const [isMobile] = useMediaQuery("(max-width: 966px)");

    return (
        <Flex
            direction={isMobile ? "column" : "row"}
            alignItems={isMobile ? 'left' : "center"}
            justifyContent='space-between'
            paddingRight={isMobile ? "15px" : "80px"}
            borderBottom='solid black 1px'
            paddingBottom={13}
            wrap="wrap"
        >
            <Box
                flex="1"
                minWidth={isMobile ? "auto" : "200px"}
                marginLeft={isMobile ? 'var(--content-margin-left-mobile)' : 'var(--content-margin-left)'}

            >
                <Text
                    marginY={0}
                    marginTop={isMobile ? 'var(--padding-content-mobile)' : 'var(--padding-content)'}
                    marginBottom={isMobile ? 'var(--padding-content-mobile)' : 'var(--padding-content)'}
                    fontSize={isMobile ? "var(--section-title-size-mobile)" : "var(--section-title-size)"}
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
                            marginY={0}
                            marginTop={isMobile ? 'var(--padding-content-mobile)' : 'var(--padding-content)'}
                            marginBottom={isMobile ? 'var(--padding-content-mobile)' : 'var(--padding-content)'}
                            maxWidth="350px"
                            marginLeft={isMobile ? 'var(--content-margin-left-mobile)' : 'var(--content-margin-left)'}
                        >
                            {info}
                        </Text>
                    </Box>
                    <ArchiveLink href={pdfLink}>
                        <Image
                            src={pdfLinkIcon}
                            alt="Icon"
                            width={35}
                            height={35}
                        />
                    </ArchiveLink>
                </Flex>
            )}
            {!isMobile && (
                <>
                    <Box flex="1" minWidth="200px">
                        <Text
                            marginY={0}
                            marginTop={isMobile ? 'var(--padding-content-mobile)' : 'var(--padding-content)'}
                            marginBottom={isMobile ? 'var(--padding-content-mobile)' : 'var(--padding-content)'}
                            maxWidth="550px"

                        >
                            {info}
                        </Text>
                    </Box>
                    <ArchiveLink href={pdfLink}>
                        <Image
                            src={pdfLinkIcon}
                            alt="Icon"
                            width={35}
                            height={35}
                        /> </ArchiveLink>
                </>
            )}
        </Flex>
    );
};
