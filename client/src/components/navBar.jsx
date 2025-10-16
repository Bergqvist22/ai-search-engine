import * as React from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import './navBar.css';
export default function NavBar() {
  const [value, setValue] = React.useState('one');

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box className="nav-bar-box" sx={{ width: '100%' }}>
      <Tabs
        value={value}
        onChange={handleChange}
        textColor="secondary"
        indicatorColor="secondary"
        aria-label="secondary tabs example"
      >
        <Tab value="one" label="Item One" sx={{ mx: 10, color: 'white', fontSize: '1.2rem' }} />
        <Tab value="two" label="Item Two" sx={{ mx: 10, color: 'white', fontSize: '1.2rem' }} />
        <Tab value="three" label="Item Three" sx={{ mx: 10, color: 'white', fontSize: '1.2rem' }} />
      </Tabs>
    </Box>
  );
}
