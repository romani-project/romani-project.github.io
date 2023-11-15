import {Box, Link, Image, Text, HStack} from '@chakra-ui/react';
import {Link as RouterLink} from 'react-router-dom';
import {useTranslation} from 'react-i18next';
import bka_en from '../assets/BKA_Logo_eng.svg';
import bka_de from '../assets/BKA_Logo_deu.svg';

const bkaLink = 'https://www.bundeskanzleramt.gv.at/themen/volksgruppen.html';
export function Footer() {
    const {t, i18n} = useTranslation();
    const bkaIcon = i18n.language.startsWith('de') ? bka_de : bka_en;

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
                <Link
                    href={bkaLink}
                    isExternal
                >
                    {t('minorityPromotion')}
                </Link>
                <Link
                    href={bkaLink}
                    isExternal
                    display="flex"
                    alignItems="center">
                    <Image
                        src={bkaIcon}
                        alt="Icon"
                        width={200}
                        height={50}
                    />
                </Link>
                <Link as={RouterLink} to="/impressum">
                    {t('imprint')}
                </Link>
                <Link as={RouterLink} to="/hi">
                    {t('privacyPolicy')}
                </Link>
            </HStack>
        </Box>
    );
}
