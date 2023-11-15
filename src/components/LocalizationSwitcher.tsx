import React, { useState } from 'react';
import {Circle, Text, useMediaQuery} from '@chakra-ui/react';
import { useTranslation } from 'react-i18next';

const LanguageToggle = () => {
    const { i18n } = useTranslation(); // Corrected this line
    const [activeLanguage, setActiveLanguage] = useState(i18n.language);
    const [isMobile] = useMediaQuery("(max-width: 750px)");

    const toggleLanguage = () => {
        const newLanguage = activeLanguage === 'de' ? 'en' : 'de';
        i18n.changeLanguage(newLanguage); // Corrected this line
        setActiveLanguage(newLanguage); // Added this line to update the state
    };

    return (
        <Circle
            size={isMobile ? "58px" : "80px"}
            bg="white"
            border="1px solid var(--romani-blue)"
            onClick={toggleLanguage}
            position={"absolute"}
            right={1}
            bottom={isMobile ? 60 : 250}
            zIndex={1}
        >
            <Text color={activeLanguage === 'de' ? 'var(--romani-blue)' : 'var(--romani-grey)'}>
                DE
            </Text>
            <Text as="span" mx={2} color="var(--romani-grey)">
                /
            </Text>
            <Text color={activeLanguage === 'en' ? 'var(--romani-blue)' : 'var(--romani-grey)'}>
                EN
            </Text>
        </Circle>
    );
};

export default LanguageToggle;
