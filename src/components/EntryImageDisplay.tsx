import {Image} from '@chakra-ui/react';
import imageSrc from '../assets/Archiv_02.jpg';

export const EntryImageDisplay = () => {
    return (
            <Image
                objectFit={'cover'}
                boxSize={'100%'}
                src={imageSrc}
                alt="Description"
                maxHeight={'100%'}
                minHeight={'100%'}
            />
    );
};
