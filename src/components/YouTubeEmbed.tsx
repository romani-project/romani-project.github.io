import React from 'react';
import { Box, Text, AspectRatio, useMediaQuery } from '@chakra-ui/react';

const YouTubeEmbed = ({ title, videoId, description, fontColor }) => {
    const [isMobile] = useMediaQuery("(max-width: 966px)");
    const videoSrc = `https://www.youtube.com/embed/${videoId}?rel=0`;

    return (
        <Box textAlign="left">
            <Text
                fontSize={isMobile ? '15px' : '40px'}
                color={fontColor}
            >
                {title}
            </Text>
            <AspectRatio ratio={16 / 9} mb={4}>
                <iframe
                    src={videoSrc}
                    title={title}
                    allowFullScreen
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                />
            </AspectRatio>
            <Text
                color={fontColor}
                fontSize={isMobile ? '10px' : '20px'}
            >
                {description}
            </Text>
        </Box>
    );
};

export default YouTubeEmbed;
