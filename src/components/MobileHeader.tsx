import { Flex, Text } from '@chakra-ui/react';

export const MobileHeader = () => {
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
        </Flex>
    );
};
