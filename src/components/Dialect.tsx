import {CustomAccordion} from "./CustomAccordion.tsx";
import {IDialect} from "../interfaces/IDialect.ts";
import {Box, Text, Flex, Spacer, useMediaQuery, AccordionPanel} from "@chakra-ui/react";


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
                {dialect.text.map((datum) => {
                    return(
                        <Box borderTop="1px solid #E2E8F0">
                            <Text>as</Text>
                        </Box>
                    );
                })}
            </AccordionPanel>
        </CustomAccordion>
    );
}