import {Box, Image, VStack, Text, Flex, Link} from '@chakra-ui/react';
import Logo from '../assets/RP_Logo.svg';

export const ImpressumPage = () => {
    return (
        <Flex
            direction="column"
            minHeight="75vh" // TODO: Optimize this, footer should stay on the bottom
        >            <VStack spacing={4} align="start" marginY={100} marginX={100}>
                <Image
                    src={Logo}
                    alt="Logo"
                    width="135px"
                    height="auto"
                />
                <Text fontSize="sm" fontWeight="normal">
                    © [romani] project / Dieter W. Halwachs
                </Text>
                <Text fontSize="sm" fontWeight="normal">
                    represented by
                    <Link
                        href={"https://akademie-graz.at/"}
                        isExternal
                        color={"var(--romani-blue)"}
                    > Akademie Graz
                    </Link>
                    on behalf of
                    <Link
                        href={"http://www.roma-service.at/"}
                        isExternal
                        color={"var(--romani-blue)"}
                    >  Roma Service </Link>
                    &
                    <Link
                        href={"https://www.romano-centro.org/"}
                        isExternal
                        color={"var(--romani-blue)"}
                    > Romano Centro </Link>
                </Text>
                    <Box>
                        <Text fontSize="sm">
                            Design: Linda Schneider
                        </Text>
                    </Box>
                    <Box>
                        <Text fontSize="sm">
                            Technik: Valentin Edelsbrunner
                        </Text>
                    </Box>
            </VStack>
        </Flex>
);
};
