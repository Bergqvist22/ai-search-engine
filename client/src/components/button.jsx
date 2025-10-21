import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import './button.css';
export default function Button() {
  const [value, setValue] = React.useState('one');

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box className="nav-bar-box" sx={{ width: '100%' }}>
      <Tabs
        value={value}
        onChange={handleChange}
        textColor="inherit"
        indicatorColor="none"
        aria-label="secondary tabs example"
      >
        <Tab value="one" label="Log In" sx={{ mx: 10, color: 'white', fontSize: '1.2rem' }} />
        <Tab value="two" label="Start chat" sx={{ mx: 10, color: 'white', fontSize: '1.2rem' }} />
      </Tabs>
    </Box>
  );
}
