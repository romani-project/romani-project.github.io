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
            padding="0 20px"
            height="40px"
        >
            {/* Left Box for Logo */}
            <Box>
                <Link as={RouterLink} to="">
                    <Image
                        src={Logo}
                        alt="Icon"
                        width="135px"
                        height="auto"
                    />
                </Link>
            </Box>

            <Box flex="1" textAlign="center">
                <Link as={RouterLink} to="/archive">
                    <Text>
                        {t('archive')}
                    </Text>
                </Link>
            </Box>

            <Box>
                <Text>{'[]'}</Text>
            </Box>
        </Flex>
    );
};
