import {Box, Image} from '@chakra-ui/react';
import imageSrc from '../assets/Archiv_02.jpg';
import React from "react";

export const EntryImageDisplay = () => {
    return (
        <Box position="relative" width="100vw" minHeight="100vh" overflow="hidden">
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
        </Box>
    );
};
