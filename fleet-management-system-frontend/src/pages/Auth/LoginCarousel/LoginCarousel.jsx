import { Stack, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import Carousel from '@/components/Carousel';

function LoginCarousel({ interval = 5000 }) {
  const [index, setIndex] = useState(0);
  const slidesData = [
    {
      title: 'Fleet Management',
      text: 'Involves overseeing vehicle use, maintenance, and operation to ensure efficiency, safety, and cost-effectiveness, including tracking, scheduling, and compliance',
    },
    {
      title: 'Greenhouse Gases',
      text: 'Trap heat in the atmosphere, causing severe global warming. Major contributors include carbon dioxide, methane, and nitrous oxide emissions.',
    },
    {
      title: 'Insurance',
      text: 'Provides financial protection against unexpected events, covering risks like accidents, illness, or property damage, ensuring peace of mind.',
    },
    {
      title: 'Roadside Assistance',
      text: 'Provides on-the-spot help for vehicle breakdowns, offering services like towing, tire changes, and jump-starts, ensuring safety and efficiency.',
    },
  ];

  useEffect(() => {
    const intervalId = setInterval(() => {
      setIndex((prevIndex) => {
        if (prevIndex === slidesData.length - 1) {
          return 0;
        }

        return prevIndex + 1;
      });
    }, interval);

    return () => clearInterval(intervalId);
  }, [index]);

  return (
    <Stack
      direction="column"
      sx={{
        width: '0',
        height: '100%',
        position: 'relative',
        alignItems: 'center',
        justifyContent: 'flex-end',
        backgroundColor: 'black',
        flex: '1 1 0px',
      }}
    >
      <Carousel
        images={['./images/carousel/1.jpg', './images/carousel/2.jpg', './images/carousel/3.jpg']}
        interval={interval}
        autoplay
      />
      <Stack
        direction="column"
        sx={{
          position: 'absolute',
          alignItems: 'flex-start',
          justifyContent: 'flex-end',
          color: 'white',
          padding: '6rem 12rem 6rem 3rem',
          background: 'linear-gradient(to top, #000, transparent)',
          width: '100%',
          height: '80%',
        }}
      >
        {slidesData.map((slide, i) => (
          <Stack
            direction="column"
            key={i}
            sx={{
              opacity: i === index ? 1 : 0,
              transition: 'opacity 1s',
              position: 'absolute',
              width: '80%',
            }}
          >
            <Typography variant="h4" sx={{ margin: '0' }}>
              {slide.title}
            </Typography>
            <Typography variant="body1">{slide.text}</Typography>
          </Stack>
        ))}
      </Stack>
    </Stack>
  );
}

export default LoginCarousel;
