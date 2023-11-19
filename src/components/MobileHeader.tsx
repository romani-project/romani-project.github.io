import {Flex, Image, Link, Text} from '@chakra-ui/react';
import {Link as RouterLink} from "react-router-dom";
import Logo from "../assets/RP_Logo.svg";
import {useTranslation} from "react-i18next";
import {MobileNavbar} from "./MobileNavbar.tsx";

export const MobileHeader = () => {
    const {t} = useTranslation();

    return (
        <Flex
            as="header"
            borderBottom="1px solid black"
            justifyContent="space-between"
            alignItems="center"
            height="40px"
            zIndex={99}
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
            <MobileNavbar></MobileNavbar>
        </Flex>
    );
};
