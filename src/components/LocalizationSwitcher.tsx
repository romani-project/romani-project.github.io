import React, { useState } from 'react';
import { Circle, Text } from '@chakra-ui/react';
import { useTranslation } from 'react-i18next';

const LanguageToggle = () => {
    const { i18n } = useTranslation(); // Corrected this line
    const [activeLanguage, setActiveLanguage] = useState(i18n.language);

    const toggleLanguage = () => {
        const newLanguage = activeLanguage === 'de' ? 'en' : 'de';
        i18n.changeLanguage(newLanguage); // Corrected this line
        setActiveLanguage(newLanguage); // Added this line to update the state
    };

    return (
        <Circle
            size="75px"
            bg="white"
            border="2px solid"
            onClick={toggleLanguage}
            position={"absolute"}
            right={1}
            bottom={250}
            zIndex={1}
        >
            <Text color={activeLanguage === 'de' ? 'black' : 'gray'}>
                DE
            </Text>
            <Text as="span" mx={2} color="gray">
                /
            </Text>
            <Text fontSize="sm" color={activeLanguage === 'en' ? 'black' : 'gray'}>
                EN
            </Text>
        </Circle>
    );
};

export default LanguageToggle;
