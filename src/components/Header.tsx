import { Box, Flex, Image, Link, Text } from '@chakra-ui/react';
import Logo from '../assets/RP_Logo.svg';
import { useTranslation } from 'react-i18next';
import { Link as RouterLink } from "react-router-dom";

export const Header = () => {
    const { t } = useTranslation();

    return (
        <Flex
            as="header"
            borderBottom="1px solid black"
            justifyContent="space-between"
            alignItems="center"
            height="40px"
        >
            {/* Left Box for Logo */}
            <Link as={RouterLink} to="">

            <Box>
                    <Image
                        src={Logo}
                        marginTop={10}
                        alt="Icon"
                        minWidth="128px"
                        width="128px"
                        height="auto"
                    />
            </Box>
            </Link>

            <Link as={RouterLink} to="/archive">

            <Box flex="1" textAlign="center">
                    <Text>
                        {t('archive')}
                    </Text>
            </Box>
            </Link>

            <Box
                minWidth={128}
                >
                <Text
                    marginRight={10}
                    textAlign={'right'}
                >{'[]'}</Text>
            </Box>
        </Flex>
    );
};
