import React from 'react';
import {Box, Image, useMediaQuery} from '@chakra-ui/react';
import Slider from 'react-slick';

import Logo from '../assets/RP_Logo.svg';

import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

import imageSrc1 from '../assets/Landingpage_01.jpg';
import imageSrc2 from '../assets/Landingpage_02.jpg';
import imageSrc3 from '../assets/Landingpage_03.jpg';

// Slide component that includes the background image and the logo overlay
const Slide = ({imageSrc}) => {
    const [isMobile] = useMediaQuery("(max-width: 966px)");

    const maskStyle = {
        mask: `url(${Logo}) no-repeat center / contain`,
        WebkitMask: `url(${Logo}) no-repeat center / contain`,
        maskSize: isMobile ? '500px' : '1500px',
        WebkitMaskSize: isMobile ? '500px' : '1500px',
        WebkitFilter: 'contrast(160%)',
        width: '100%',
        height: '100%',
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        backgroundImage: `url(${imageSrc})`
    };


    return (
        <Box position="relative" height="100vh" overflow="hidden">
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
                <Box
                    position="absolute"
                    top="35%"
                    left="50%"
                    transform="translate(-50%, -50%)"
                    width="100%"
                    height="100%"
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                >
                    <Image
                        alt="romani [project] Logo"
                        style={maskStyle}
                    />
            </Box>
        </Box>
    );
};

export const ImageViewer = () => {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3500,
        appendDots: dots => (
            <Box
                style={{
                    bottom: '25px',
                }}
                className="container-dots"
            >
                <ul style={{margin: '0px'}}> {dots} </ul>
            </Box>
        ),
        dotsClass: 'slick-dots custom-dots',
    };

    return (
        <Box position="relative" width="100vw" height="100vh" overflow="hidden">
            <Slider {...settings}>
                <Slide imageSrc={imageSrc1}/>
                <Slide imageSrc={imageSrc2}/>
                <Slide imageSrc={imageSrc3}/>
            </Slider>
        </Box>
    );
};
