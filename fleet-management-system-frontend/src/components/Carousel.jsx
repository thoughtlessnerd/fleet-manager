import { Box } from '@mui/material';
import React, { useEffect, useState } from 'react';

function Carousel({ autoplay, style, className, interval, images }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (autoplay) {
      const intervalId = setInterval(() => {
        setIndex((prevIndex) => {
          if (prevIndex === images.length - 1) {
            return 0;
          }

          return prevIndex + 1;
        });
      }, interval);

      return () => clearInterval(intervalId);
    }
  }, [index]);

  return (
    <Box
      sx={{
        width: '100%',
        height: '100%',
        display: 'flex',
        backgroundColor: 'red',
        position: 'absolute',
        overflow: 'hidden',
        ...style,
      }}
      className={className}
    >
      {images.map((image, i) => (
        <Box
          component="img"
          key={i}
          src={image}
          sx={{
            height: '100%',
            objectFit: 'contain',
            opacity: i === index ? 1 : 0,
            transition: 'opacity 1s',
            position: 'absolute',
          }}
          alt="hero"
        />
      ))}
    </Box>
  );
}

export default Carousel;
