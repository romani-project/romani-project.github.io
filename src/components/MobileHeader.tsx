import {Flex, Image, Link, Text} from '@chakra-ui/react';
import {Link as RouterLink} from "react-router-dom";
import Logo from "../assets/RP_Logo.svg";
import {useTranslation} from "react-i18next";
import {MobileNavbar} from "./MobileNavbar.tsx";

export const MobileHeader = () => {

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
                    marginTop={10}
                    alt="Icon"
                    minWidth="128px"
                    width="128px"
                    height="auto"
                />
            </Link>
            <MobileNavbar></MobileNavbar>
        </Flex>
    );
};
