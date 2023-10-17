import { Box, Text } from '@chakra-ui/react';
import { useTranslation } from 'react-i18next';

export const EntryPageTextDisplay = () => {
    const { t } = useTranslation();

    return (
        <Box
            p={5} // padding
            lineHeight="1.6" // line-height
            maxWidth="1200px" // max-width
            marginX="auto" // horizontal auto margins for centering
        >
            <Text>{t('entryText')}</Text>
        </Box>
    );
};
