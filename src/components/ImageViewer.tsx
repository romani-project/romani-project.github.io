import React from 'react';
import {Box, Text, useMediaQuery} from '@chakra-ui/react';
import imageSrc from '../assets/Landingpage_01.jpg'

export const ImageViewer = () => {
    const [isMobile] = useMediaQuery("(max-width: 966px)");

    return (
        <Box position="relative" width="100vw" height="100vh" overflow="hidden">
            {/* Background image */}
            <Box
                bgImage={`url(${imageSrc})`}
                bgPosition="center"
                bgRepeat="no-repeat"
                bgSize="cover"
                position="absolute"
                top="0"
                left="0"
                right="0"
                bottom="0"
            />
            {/* Text with fixed padding from top */}
            <Box
                position="absolute"
                top="0"
                pt="6vh"
                width="100%"
                height="100%"
            >
                <Text
                    fontSize={isMobile ? 55 : 180}
                    color="transparent"
                    textAlign="center"
                    bgImage={`url(${imageSrc})`}
                    bgPosition="center"
                    bgRepeat="no-repeat"
                    bgSize="cover"
                    bgClip="text"
                    sx={{
                        // WebkitTextStroke: '1px rgba(27, 104, 210, 0.8)', // Adds a border around the text
                        WebkitTextStroke: '1px rgba(255, 255, 255, 0.4)', // Adds a border around the text
                    }}
                >
                    romani [project]
                </Text>
            </Box>
        </Box>
    );
};
