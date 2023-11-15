import { Flex, Text } from '@chakra-ui/react';

export const MobileHeader = () => {
    return (
        <Flex
            as="header"
            borderBottom="1px solid black"
            justifyContent="space-between"
            alignItems="center"
            padding="0 20px"
            height="40px"
        >
            <Text fontSize="md">{"[romani] project"}</Text>
        </Flex>
    );
};
