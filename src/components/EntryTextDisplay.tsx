import {Box, Text, useMediaQuery} from '@chakra-ui/react';
import { useTranslation } from 'react-i18next';

export const EntryTextDisplay = () => {
    const { t } = useTranslation();
    const [isMobile] = useMediaQuery("(max-width: 966px)");

    return (
        <Box
            maxWidth="1200px" // max-width
            marginX={isMobile ? 10: 125}
        >
            <Text
            >
                {t('entryText')}
            </Text>
        </Box>
    );
};
