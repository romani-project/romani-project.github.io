import {Flex, Image, Link, Text} from '@chakra-ui/react';
import {Link as RouterLink} from "react-router-dom";
import Logo from "../assets/RP_Logo.svg";
import {useTranslation} from "react-i18next";

export const MobileHeader = () => {
    const {t} = useTranslation();

    return (
        <Flex
            as="header"
            borderBottom="1px solid black"
            justifyContent="space-between"
            alignItems="center"
            padding="0 20px"
            height="40px"
        >
            <Link as={RouterLink} to="">
                <Image
                    src={Logo}
                    alt="Icon"
                    width="135px" // Example fixed width
                    height="auto" // Maintain aspect ratio
                    marginEnd="10px" // Optional: Adds space after the logo
                />
            </Link>
            <Link as={RouterLink} to="/archive">
                <Text>{t('archive')}</Text>
            </Link>
        </Flex>
    );
};
