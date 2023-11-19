import {VStack, Box, Flex, Text, useMediaQuery} from "@chakra-ui/react";

export const DialectBoxes = () => {
    const [isMobile] = useMediaQuery("(max-width: 750px)");

    const boxesData = [
        {
            bgColor: "#E15A65",
            title: "Arlije",
            description: "Northern Greece, Macedonia, Kosovo Southern Serbia / worldwide"
        },
        {
            bgColor: "#CF3030",
            title: "Burgendland Romani",
            description: "Burgenland / East Austrian Cities"
        },
        {
            bgColor: "#EE7226",
            title: "Gurbet",
            description: "Macedonia, Montenegro, Croatia, Central Serbia, Vojvodina / worldwide"
        },
        // Add additional box data here
    ];

    const boxesData2 = [
        {
            bgColor: "#FAB72D",
            title: "Kalderaš",
            description: "Romania, Russia, Central Serbia / worldwide"
        },
        {
            bgColor: "#BEB98B",
            title: "Lovara",
            description: "Hungary, Poland, Russia, Slovakia / worldwide"
        },
        {
            bgColor: "#80B0B7",
            title: "Servika",
            description: "Slovakia, Czech Republic, Western Ukraine / Europe"
        }
    ];

    return (
        <>
            <Flex
                direction={isMobile ? "column" : "row"}
                justify="space-between"
                wrap="wrap"
                marginLeft={isMobile ? 10 : 40}
                marginRight={isMobile ? 10 : 40}
            >
                {boxesData.map((box, index) => (
                    <VStack
                        key={index}
                        flex="1"
                        minW="200px"
                        minHeight="200px"
                        alignItems="flex-start"
                        m="10px"
                    >
                        <Box
                            w="100%"
                            h={isMobile ? "200px" : "300px"}
                            bg={box.bgColor}
                            display="flex"
                            justifyContent="center"
                            alignItems="center"
                            borderRadius="md"
                            boxShadow="base"
                        >
                            <Text
                                fontSize="65"
                                color="black"
                                textAlign={"center"}
                            >
                                {box.title}
                            </Text>
                        </Box>
                        <Text
                            fontSize="md"
                            color="gray.600"
                            textAlign="left"
                            w="100%"
                            marginY={0}
                        >
                            {box.description}
                        </Text>
                    </VStack>
                ))}
            </Flex>
            <Flex
                direction={isMobile ? "column" : "row"}
                justify="space-between"
                wrap="wrap"
                marginLeft={isMobile ? 10 : 40}
                marginRight={isMobile ? 10 : 40}
            >
                {boxesData2.map((box, index) => (
                    <VStack
                        key={index}
                        flex="1"
                        minW="200px"
                        minHeight="200px"
                        alignItems="flex-start"
                        m="10px"
                    >
                        <Box
                            w="100%"
                            h={isMobile ? "200px" : "300px"}
                            bg={box.bgColor}
                            display="flex"
                            justifyContent="center"
                            alignItems="center"
                            borderRadius="md"
                            boxShadow="base"
                        >
                            <Text
                                fontSize="65"
                                color="black"
                                textAlign={"center"}
                            >
                                {box.title}
                            </Text>
                        </Box>
                        <Text
                            fontSize="md"
                            color="gray.600"
                            textAlign="left"
                            w="100%"
                            marginY={0}
                        >
                            {box.description}
                        </Text>
                    </VStack>
                ))}
            </Flex>
        </>
    );
};
