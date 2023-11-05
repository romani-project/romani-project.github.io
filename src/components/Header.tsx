import {Flex, Image, Link, Text} from '@chakra-ui/react';
import Logo from '../assets/RP_Logo.svg';
import {useTranslation} from 'react-i18next';

export const Header = () => {
    const {t} = useTranslation();

    return (
        <Flex
            as="header"
            borderBottom="2px solid black"
            justifyContent="space-between"
            alignItems="center"
            padding="0 20px"
            height="60px" // Adjusted height to give more space for the logo
        >
            <Image
                src={Logo}
                alt="Icon"
                width="135px" // Example fixed width
                height="auto" // Maintain aspect ratio
                marginEnd="10px" // Optional: Adds space after the logo
            />
            <Text>{t('archive')}</Text>
            <Text>{'[]'}</Text>
        </Flex>
    );
};
