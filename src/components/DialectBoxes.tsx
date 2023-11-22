import {VStack, Box, Flex, Text, useMediaQuery} from "@chakra-ui/react";

// Images are imported and will be used as background images for the boxes
import img_arlije from "../assets/Landingpage_Arlije.jpg";
import img_burgenland from "../assets/Landingpage_Burgenland_Romani.jpg";
import img_gurbet from "../assets/Landingpage_Gurbet.jpg";
import img_kalders from "../assets/Landingpage_Kalderas.jpg";
import img_lovara from "../assets/Landingpage_Lovara.jpg";
import img_servika from "../assets/Landingpage_Servika.jpg";

export const DialectBoxes = () => {
    const [isMobile] = useMediaQuery("(max-width: 966px)");

    const boxesData = [
        {
            image: img_arlije,
            title: "Arlije",
            description: "Northern Greece, Macedonia, Kosovo Southern Serbia / worldwide"
        },
        {
            image: img_burgenland,
            title: "Burgendland Romani",
            description: "Burgenland / East Austrian Cities"
        },
        {
            image: img_gurbet,
            title: "Gurbet",
            description: "Macedonia, Montenegro, Croatia, Central Serbia, Vojvodina / worldwide"
        },
        // Additional boxes can be added here
    ];

    const boxesData2 = [
        {
            image: img_kalders,
            title: "Kalderaš",
            description: "Romania, Russia, Central Serbia / worldwide"
        },
        {
            image: img_lovara,
            title: "Lovara",
            description: "Hungary, Poland, Russia, Slovakia / worldwide"
        },
        {
            image: img_servika,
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
                        spacing="4"
                    >
                        <Box
                            w="100%"
                            h={isMobile ? "200px" : "300px"}
                            backgroundImage={`url(${box.image})`}
                            backgroundPosition="center"
                            backgroundRepeat="no-repeat"
                            backgroundSize="cover"
                            display="flex"
                            justifyContent="center"
                            alignItems="center"
                            borderRadius="md"
                            boxShadow="base"
                        >
                            <Text
                                fontSize={isMobile ? "40" : "35"}
                                color="white"
                                fontWeight="bold"
                                textAlign="center"
                                style={{textShadow: '2px 2px 4px rgba(0,0,0,0.5)'}}
                            >
                                {box.title}
                            </Text>
                        </Box>
                        <Text
                            fontSize="md"
                            color="gray.600"
                            textAlign="left"
                            w="100%"
                        >
                            {box.description}
                        </Text>
                    </VStack>
                ))}
            </Flex>
            {/*# TODO: Remove duplicate code (!)*/}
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
                        spacing="4"
                    >
                        <Box
                            w="100%"
                            h={isMobile ? "200px" : "300px"}
                            backgroundImage={`url(${box.image})`}
                            backgroundPosition="center"
                            backgroundRepeat="no-repeat"
                            backgroundSize="cover"
                            display="flex"
                            justifyContent="center"
                            alignItems="center"
                            borderRadius="md"
                            boxShadow="base"
                        >
                            <Text
                                fontSize={isMobile ? "40" : "35"}
                                color="white"
                                fontWeight="bold"
                                textAlign="center"
                                style={{textShadow: '2px 2px 4px rgba(0,0,0,0.5)'}}
                            >
                                {box.title}
                            </Text>
                        </Box>
                        <Text
                            fontSize="md"
                            color="gray.600"
                            textAlign="left"
                            w="100%"
                        >
                            {box.description}
                        </Text>
                    </VStack>
                ))}
            </Flex>
        </>
    );
};
