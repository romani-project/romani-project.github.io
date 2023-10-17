import { Flex, Text } from '@chakra-ui/react';
import { useTranslation } from 'react-i18next';

export const Header = () => {
    const { t } = useTranslation();

    return (
        <Flex
            as="header"
            borderBottom="2px solid black"
            justifyContent="space-between"
            alignItems="center"
            padding="0 20px"
            height="40px"
        >
            <Text fontSize="md">{"[romani] project"}</Text>
            <Text fontSize="md">{t('archive')}</Text>
            <Text fontSize="md">{'[]'}</Text>
        </Flex>
    );
};
