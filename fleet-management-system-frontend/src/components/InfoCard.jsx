import { Card, CardContent, Stack, Typography } from '@mui/material';

function InfoCard({ caption, info, icon }) {
  return (
    <Card
      variant="outlined"
      className="info-card"
      sx={{
        borderRadius: '1rem',
        width: '100%',
      }}
    >
      <CardContent
        sx={{
          padding: '1rem 0.5rem',
          '&:last-child': {
            paddingBottom: '1rem',
          },
        }}
      >
        <Stack direction="row" alignItems="center" spacing={2}>
          {icon && (
            <Stack
              direction="column"
              alignItems="center"
              justifyContent="center"
              sx={{
                backgroundColor: 'primary.light',
                color: 'primary.main',
                borderRadius: '0.5rem',
                padding: '0.5rem',
                width: '3rem',
                height: '3rem',
              }}
            >
              {icon}
            </Stack>
          )}
          <Stack direction="column">
            <Typography
              variant="overline"
              sx={{ color: 'primary.textDark', textTransform: 'capitalize' }}
              lineHeight={1.5}
            >
              {caption}
            </Typography>
            <Typography variant="h5" fontWeight={600}>
              {info}
            </Typography>
          </Stack>
        </Stack>
      </CardContent>
    </Card>
  );
}

export default InfoCard;
