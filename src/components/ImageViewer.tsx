import React from 'react';
import {Box, Text, useMediaQuery} from '@chakra-ui/react';
import imageSrc from '../assets/entry_02.jpg'; // Replace with your actual image path

export const ImageViewer = () => {
    const [isMobile] = useMediaQuery("(max-width: 750px)");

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
                pt="6vh" // Fixed padding from top, adjust value as needed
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
                        WebkitTextStroke: '1px rgba(0, 0, 0, 1)', // Adds a border around the text
                    }}
                    _after={{
                        content: '""',
                        position: 'absolute',
                        width: 'full',
                        height: 'full',
                        backgroundColor: 'rgba(255, 255, 255, 1)', // Slightly dark overlay with 0.1 opacity
                        zIndex: -1,
                    }}
                >
                    romani [project]
                </Text>
            </Box>
        </Box>
    );
};
