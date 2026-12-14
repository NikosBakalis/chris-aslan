import React, { useEffect, useRef, useState } from 'react';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import './Gallery.css';
import { Box, Button, Typography, Link, useMediaQuery } from '@mui/material';

interface GalleryProps {
  images?: string[];
  link?: string;
}

const Gallery: React.FC<GalleryProps> = ({ images, link }) => {
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const slider = useRef<Slider>(null);
  const [paused, setPaused] = useState(false);
  const hasMultipleImages = (images?.length ?? 0) > 1;
  const canAutoplay = hasMultipleImages && !prefersReducedMotion;

  useEffect(() => {
    if (canAutoplay && !paused) {
      slider.current?.slickPlay();
    } else {
      slider.current?.slickPause();
    }
  }, [canAutoplay, paused]);

  const settings = {
    dots: hasMultipleImages,
    infinite: hasMultipleImages,
    autoplay: canAutoplay,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    pauseOnFocus: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    lazyLoad: "ondemand" as const,
    adaptiveHeight: true,
    dotsClass: "slick-dots custom-dots", // Custom class for styling
  };

  if (!images || images.length === 0) {
    return (
      <Typography variant="h6" component="div">
        No images to display
      </Typography>
    );
  }

  return (
    <Box className="gallery" sx={{
      width: 'auto',
      px: 4,
      pt: 2,
      pb: 4,
      '& .slick-prev::before, & .slick-next::before': { color: 'primary.main' },
    }}>
      {canAutoplay && (
        <Button size="small" onClick={() => setPaused(value => !value)}>
          {paused ? 'Play slideshow' : 'Pause slideshow'}
        </Button>
      )}
      <Slider ref={slider} {...settings}>
        {images.map((image, index) => (
          <Box
            key={index}
            className="gallery-item"
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: { xs: '300px', sm: '400px', md: '500px' },
              overflow: 'hidden',
              px: 2,
            }}
          >
            <Box
              component="img"
              src={image}
              alt={`Slide ${index + 1}`}
              sx={{ 
                maxWidth: '100%', 
                maxHeight: '100%', 
                objectFit: 'contain',
                borderRadius: 1,
              }}
            />
          </Box>
        ))}
      </Slider>
      {link && (
        <Box sx={{ textAlign: 'center', mt: 3, mb: 2 }}>
          <Link 
            href={link} 
            target="_blank" 
            rel="noopener noreferrer"
            sx={{
              color: 'primary.main',
              textDecoration: 'none',
              fontWeight: 500,
              '&:hover': {
                textDecoration: 'underline',
              },
            }}
          >
            More Information
          </Link>
        </Box>
      )}
    </Box>
  );
}

export default Gallery;
