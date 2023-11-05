import {CustomAccordion} from "./CustomAccordion.tsx";
import {IDialect, IDialectText, IMaterial} from "../interfaces/IDialect.ts";
import {Box, Text, Flex, Spacer, useMediaQuery, AccordionPanel, Link} from "@chakra-ui/react";
import {DownloadIcon} from "@chakra-ui/icons";


export const Dialect = ({dialect}): IDialect => {
    const [isMobile] = useMediaQuery('(max-width: 750px)');

    const LabelValue = ({label, value}) => (
        <Flex direction={isMobile ? "column" : "row"}>
            <Box flex={1}><Text marginY={0}>{label}</Text></Box>
            <Box flex={6}><Text marginY={0}>{value}</Text></Box>
        </Flex>
    );

    return (
        <CustomAccordion title={dialect.dialect}>
            <AccordionPanel pb={4} marginLeft={30} marginRight={30}>
                <Box borderTop="1px solid #E2E8F0">
                    <LabelValue label="Bezeichnung:" value={dialect.denomination}/>
                    <LabelValue label="Dialektgruppe:" value={dialect.group}/>
                    <LabelValue label="Verbreitung:" value={dialect.distribution}/>
                    <LabelValue label="Österreich:" value={dialect.AT}/>
                    <LabelValue label="Sprecher in AT:" value={dialect.ATSize}/>
                </Box>
                <Box borderTop="1px solid #E2E8F0" >
                    <Text>Texte</Text>
                    <Text>{dialect.texts}</Text>
                    {dialect.text.map((datum: IDialectText) => {
                        return (
                            <Box>
                                <Flex direction={isMobile ? "column" : "row"} maxWidth={550}>
                                    <Box flex={2} ><Text marginY={0}>{datum.title}</Text></Box>
                                    <Box flex={1}> <Link href={datum.transcriptionLink} isExternal><DownloadIcon boxSize={24}/>Transcript</Link></Box>
                                    <Box flex={1}> <Link href={datum.transcriptTranslationLink} isExternal><DownloadIcon boxSize={24}/>Translation</Link></Box>
                                    <Box flex={1}> <Link href={datum.audioLink} isExternal><DownloadIcon boxSize={24}/>Audio</Link></Box>
                                </Flex>
                            </Box>
                        );
                    })}
                </Box>
                <Box borderTop="1px solid #E2E8F0">
                    <Text>Lernen</Text>
                    <Text>{dialect.learning}</Text>
                    <Flex direction={isMobile ? "column" : "row"} gap={20}>

                        {dialect.materials.map((datum: IMaterial) => {
                            return (
                                <Link href={datum.pdfLink}><DownloadIcon boxSize={24}/>{datum.pdfName}</Link>
                            )
                        })}
                    </Flex>
                </Box>
                <Box borderTop="1px solid #E2E8F0">
                    <Text>Lexik</Text>
                    <Text>{dialect.lexic.description}</Text>
                    <Link href={dialect.lexic.lexikUrl}>RomLex Woerterbuch</Link>
                </Box>
            </AccordionPanel>
        </CustomAccordion>
    );
}