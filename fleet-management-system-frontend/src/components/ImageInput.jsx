import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import { Field } from 'formik';

export default function ImageInput({ label }) {
  const [image, setImage] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImage(imageUrl);
    }
  };

  return (
    <Box
      sx={{
        width: 200,
        height: 200,
        border: '2px dashed #ccc',
        borderRadius: '8px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        cursor: 'pointer',
        padding: image ? 0 : 2,
        transition: 'border-color 0.3s',
        '&:hover': {
          borderColor: '#000',
        },
        overflow: 'hidden',
      }}
      component="label"
    >
      {image ? (
        <Box
          sx={{
            width: '100%',
            height: '100%',
            backgroundImage: `url(${image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
      ) : (
        <>
          <UploadFileIcon fontSize="large" color="primary" />
          <Typography variant="h6" mt={2}>
            {label}
          </Typography>
          <Typography variant="body2" color="textSecondary">
            Click to Upload (or) Drag and Drop
          </Typography>
        </>
      )}
      <Field type="file" name="image" onChange={handleImageChange} style={{ display: 'none' }} />
    </Box>
  );
}
