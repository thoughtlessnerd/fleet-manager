import React from 'react';
import {
  Box,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Stack,
  Typography,
} from '@mui/material';
import { Link } from 'react-router-dom';
import {
  AirlineStopsOutlined,
  AssignmentIndRounded,
  CampaignRounded,
  DashboardRounded,
  DisplaySettings,
  EnergySavingsLeaf,
  GppGoodRounded,
  HelpOutlineRounded,
  LogoutRounded,
  MinorCrashRounded,
  PeopleOutlineRounded,
  SupportAgentRounded,
  TimeToLeaveOutlined,
} from '@mui/icons-material';

const drawerWidth = 283;

function Sidebar() {
  const linkGroups = [
    {
      caption: 'General',
      items: [
        { text: 'Dashboard', path: '/', icon: <DashboardRounded /> },
        { text: 'Drivers', path: '/drivers', icon: <PeopleOutlineRounded /> },
        { text: 'Vehicles', path: '/vehicles', icon: <TimeToLeaveOutlined /> },
        { text: 'Trips', path: '/trips', icon: <AirlineStopsOutlined /> },
        {
          text: 'Operations',
          path: '/operations',
          icon: <DisplaySettings />,
        },
      ],
    },
    {
      caption: 'Services',
      items: [
        { text: 'GHG', path: '/ghg', icon: <EnergySavingsLeaf /> },
        { text: 'Insurance', path: '/insurance', icon: <GppGoodRounded /> },
        { text: 'RSA', path: '/rsa', icon: <MinorCrashRounded /> },
        {
          text: 'Task Manager',
          path: '/task-manager',
          icon: <AssignmentIndRounded />,
        },
      ],
    },

    {
      caption: 'Support',
      items: [
        {
          text: 'Announcement',
          path: '/announcement',
          icon: <CampaignRounded />,
        },
        {
          text: 'Ask for help',
          path: '/ask-for-help',
          icon: <SupportAgentRounded />,
        },
        { text: 'FAQs', path: '/faqs', icon: <HelpOutlineRounded /> },
        { text: 'Logout', path: '/logout', icon: <LogoutRounded /> },
      ],
    },
  ];

  const [activeLink, setActiveLink] = React.useState('/');

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: {
          width: drawerWidth,
          boxSizing: 'border-box',
          backgroundColor: 'primary.gray',
          border: 'none',
        },
      }}
    >
      <Stack
        direction="column"
        sx={{
          padding: '0 1rem',
        }}
      >
        <Box
          component="img"
          src="./images/Quantron-logo.png"
          alt="logo"
          width="100%"
          marginY="2rem"
        />
        {linkGroups.map((groups) => (
          <List key={groups.caption}>
            <Typography variant="overline" sx={{ color: 'primary.textDark' }}>
              {groups.caption}
            </Typography>
            {groups.items.map((item) => (
              <ListItem
                key={item.text}
                component={Link}
                to={item.path}
                disablePadding
                sx={{
                  marginY: '4px',
                }}
              >
                <Button
                  fullWidth
                  startIcon={item.icon}
                  className={item.path === activeLink ? 'active' : ''}
                  onClick={() => setActiveLink(item.path)}
                  sx={{
                    borderRadius: '0.5rem',
                    color: 'primary.textDark',
                    padding: '0.5rem 2rem',
                    gap: '1rem',
                    '&.active': {
                      color: 'primary.textLight',
                      backgroundColor: 'primary.main',
                    },
                  }}
                >
                  <ListItemText
                    sx={{
                      textAlign: 'left',
                      textTransform: 'capitalize',
                    }}
                    primary={item.text}
                  />
                </Button>
              </ListItem>
            ))}
          </List>
        ))}
      </Stack>
    </Drawer>
  );
}

export default Sidebar;
