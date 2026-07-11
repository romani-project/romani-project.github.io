import {CustomAccordion} from "./CustomAccordion.tsx";
import {IDialect, IDialectText, IMaterial} from "../interfaces/IDialect.ts";
import {AccordionPanel, Box, Flex, Image, Link, Text, useMediaQuery} from "@chakra-ui/react";
import pdfLinkIcon from "../assets/RP_Icon_PDF-Blau.svg";
import {useTranslation} from "react-i18next";
import {ArchiveLink} from "./ArchiveLink.tsx";


    export const Dialect = ({dialect}): IDialect => {
    const {t} = useTranslation();
    const [isMobile] = useMediaQuery("(max-width: 1250px)"); //TODO: HACK?

    const LabelValue = ({label, value}) => (
        <Flex
            direction={isMobile ? "column" : "row"}
            padding={isMobile ? 5 : 0}
        >
            <Box flex={1}>
                <Text
                    marginY={0}
                    fontWeight={600}
                >
                    {label}
                </Text>
            </Box>
            <Box flex={6}>
                <Text marginY={0}>
                    {value}
                </Text>
            </Box>
        </Flex>
    );

    return (
        <CustomAccordion title={dialect.dialect}>
            <AccordionPanel pb={4}>
                <Box
                    marginLeft={isMobile ? 'var(--content-margin-left-mobile)' : 'var(--content-margin-left)'}
                    marginBottom={20}
                >
                    <LabelValue label={t('dialectDenomination')} value={dialect.denomination}/>
                    <LabelValue label={t('dialectGroup')} value={dialect.group}/>
                    <LabelValue label={t('dialectDistribution')} value={dialect.distribution}/>
                    <LabelValue label={t('dialectAustria')} value={dialect.AT}/>
                    <LabelValue label={t('dialectSize')} value={dialect.ATSize}/>
                </Box>
                <Box borderTop="1px solid #E2E8F0">
                    <Box marginLeft={isMobile ? 'var(--content-margin-left-mobile)' : 'var(--content-margin-left)'}
                         maxWidth={1300}>
                        <Text
                            fontSize={20}
                            fontWeight={600}
                        >
                            {t('dialectText')}
                        </Text>
                        <Text>{dialect.texts}</Text>
                        {dialect.text.map((datum: IDialectText) => {
                            return (
                                <Box marginBottom={20}>
                                    <Flex direction={isMobile ? "column" : "row"} maxWidth={850}>
                                        <Box flex={2}><Text marginY={0} fontWeight={600}>{datum.title}</Text></Box>
                                        <Box flex={2}>
                                            <ArchiveLink href={datum.transcriptionLink} display="flex" alignItems="center" color={'var(--romani-blue)'}>
                                                Transcription
                                                <Image
                                                    src={pdfLinkIcon}
                                                    alt="Icon"
                                                    boxSize={24} // Ensure this is a string with units to avoid confusion
                                                />
                                            </ArchiveLink>
                                        </Box>
                                        <Box flex={2}>
                                            <ArchiveLink href={datum.transcriptTranslationLink} display="flex" alignItems="center" color={'var(--romani-blue)'}>
                                                Translation
                                                <Image
                                                    src={pdfLinkIcon}
                                                    alt="Icon"
                                                    boxSize={24} // Ensure this is a string with units to avoid confusion
                                                />
                                            </ArchiveLink>
                                        </Box>
                                        <Box flex={2}>
                                            <ArchiveLink href={datum.audioLink} display="flex" alignItems="center" color={'var(--romani-blue)'}>
                                                Audio
                                                <Image
                                                    src={pdfLinkIcon}
                                                    alt="Icon"
                                                    boxSize={24} // Ensure this is a string with units to avoid confusion
                                                />
                                            </ArchiveLink>
                                        </Box>
                                    </Flex>
                                </Box>
                            );
                        })}
                    </Box>
                </Box>
                <Box borderTop="1px solid #E2E8F0">
                    <Box marginLeft={isMobile ? 'var(--content-margin-left-mobile)' : 'var(--content-margin-left)'}
                         marginBottom={20} maxWidth={1300}>
                        <Text
                            fontSize={20}
                            fontWeight={600}
                        >
                            {t('dialectsLearning')}
                        </Text>
                        <Text>{dialect.learning}</Text>
                        <Flex direction={isMobile ? "column" : "row"}>
                            {dialect.materials.map((datum: IMaterial) => {
                                return (
                                    <Box flex={1}>
                                        <ArchiveLink href={datum.pdfLink} display="flex" alignItems="left" color={'var(--romani-blue)'}>
                                            {datum.pdfName}
                                            <Image
                                                src={pdfLinkIcon}
                                                alt="Icon"
                                                boxSize={24} // Ensure this is a string with units to avoid confusion
                                            />
                                        </ArchiveLink>
                                    </Box>
                                )
                            })}
                        </Flex>
                    </Box>
                </Box>
                <Box borderTop="1px solid #E2E8F0">
                    <Box marginLeft={isMobile ? 'var(--content-margin-left-mobile)' : 'var(--content-margin-left)'}
                         marginBottom={20} maxWidth={1300}>
                        <Text
                            fontSize={20}
                            fontWeight={600}
                        >
                            Lexik
                        </Text>
                        <Text>{dialect.lexic.description}</Text>
                        <Link
                            href={dialect.lexic.lexikUrl}
                            color={'var(--romani-blue)'}
                        >
                            {t('romlexDictionary')}
                        </Link>
                    </Box>
                </Box>
            </AccordionPanel>
        </CustomAccordion>
    );
}
