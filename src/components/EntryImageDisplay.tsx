import React from 'react';
import {Box} from '@chakra-ui/react';
import Slider from 'react-slick';

import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

// Import your images
import imageSrc1 from '../assets/Archiv_01.jpg';
import imageSrc2 from '../assets/Archiv_02.jpg';
import imageSrc3 from '../assets/Archiv_03.jpg';

// Slide component for displaying each image
const Slide = ({ imageSrc }) => {
    return (
        <Box
            bgImage={`url(${imageSrc})`}
            bgPosition="center"
            bgRepeat="no-repeat"
            bgSize="cover"
            height="100vh" // Height is set to 100vh to take up the full viewport height
            width="100vw" // Width is set to 100vw to take up the full viewport width
        />
    );
};

export const EntryImageDisplay = () => {
    // Slider settings, consistent with ImageViewer
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3500,
    };

    return (
        <Box position="relative" width="100vw" minHeight="100vh" overflow="hidden">
            {/* Slider component with settings */}
            <Slider {...settings}>
                {/* Each image passed to Slide component */}
                <Slide imageSrc={imageSrc2} />
                <Slide imageSrc={imageSrc3} />
                <Slide imageSrc={imageSrc1} />
            </Slider>
        </Box>
    );
};
