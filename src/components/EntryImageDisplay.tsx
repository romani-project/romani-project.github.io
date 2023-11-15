import { Box, Image } from '@chakra-ui/react';
import imageSrc from '../assets/entry_02.jpg'; // Replace with your actual image path

export const EntryImageDisplay = () => {
    return (
            <Image
                objectFit={'cover'}
                boxSize={'100%'}
                src={imageSrc}
                alt="Description"
                maxHeight={'100%'}
            />
    );
};
