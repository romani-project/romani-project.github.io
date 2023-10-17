import { Box, Image } from '@chakra-ui/react';
import imageSrc from '../assets/img.png'; // ensure the path is correct

export const EntryPageImageDisplay = () => {
    return (
        <Box
            width="full"
            height="full"
            overflow="hidden"
            position="relative"
            display="flex"
            justifyContent="center"
            alignItems="center"
        >
            <Image
                src={imageSrc}
                alt="Description"
                maxWidth="full"
                maxHeight="full"
                objectFit="contain"
                // Adding some space around the image itself for smaller screens
                m={{ base: "4", md: "0" }} // Adds margin at the base breakpoint and removes it at the md breakpoint
            />
        </Box>
    );
};
