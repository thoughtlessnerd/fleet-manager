import * as React from 'react';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import { Paper, Stack } from '@mui/material';

function Tabs({ panels }) {
  const [value, setValue] = React.useState('0');

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Paper variant="elevation" sx={{ width: '100%', typography: 'body1', borderRadius: '1rem' }}>
      <TabContext value={value}>
        <Box
          sx={{
            borderBottom: 1,
            borderColor: 'divider',
            p: 2,
            pb: 0,
            bgcolor: 'primary.gray',
            borderRadius: '1rem 1rem 0 0',
          }}
        >
          <TabList onChange={handleChange} aria-label="lab API tabs example">
            {panels.map((panel, index) => (
              <Tab key={index} label={panel.label} value={index + ''} />
            ))}
          </TabList>
        </Box>
        <Stack
          direction="column"
          spacing={2}
          sx={{ p: 0, bgcolor: 'primary.gray', borderRadius: '0 0 1rem 1rem', overflow: 'hidden' }}
        >
          {panels.map((panel, index) => (
            <TabPanel sx={{ p: 0 }} key={index} value={index + ''}>
              {panel.component}
            </TabPanel>
          ))}
        </Stack>
      </TabContext>
    </Paper>
  );
}

export default Tabs;
