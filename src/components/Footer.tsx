import {Box, Link, Image, Text, HStack} from '@chakra-ui/react';
import {Link as RouterLink} from 'react-router-dom';
import {useTranslation} from 'react-i18next';
import icon from '../assets/react.svg';

export function Footer() {
    const {t} = useTranslation();

    return (
        <Box
            as="footer"
            marginTop="120px"
        >
            <HStack
                spacing="1"
                alignItems="center"
                justifyContent="space-around"
                wrap="wrap"
            >
                <Link as={RouterLink} to="/xx">
                    {'[romani] project'}
                </Link>
                <Link as={RouterLink} to="/xx">
                    {t('minorityPromotion')}
                </Link>
                <Link as={RouterLink} to="/xx" display="flex" alignItems="center">
                    <Image
                        src={icon}
                        alt="Icon"
                        boxSize="20px"
                    />
                    <Text>{t('federalAustria')}</Text>
                </Link>
                <Link as={RouterLink} to="/xx">
                    {t('imprint')}
                </Link>
                <Link as={RouterLink} to="/xx">
                    {t('privacyPolicy')}
                </Link>
            </HStack>
        </Box>
    );
}
