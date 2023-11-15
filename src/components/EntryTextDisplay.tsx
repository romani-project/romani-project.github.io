import { Box, Text } from '@chakra-ui/react';
import { useTranslation } from 'react-i18next';

export const EntryTextDisplay = () => {
    const { t } = useTranslation();

    return (
        <Box
            maxWidth="1200px" // max-width
            marginX={125}
        >
            <Text>{t('entryText')}</Text>
        </Box>
    );
};
