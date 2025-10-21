import * as React from 'react';
import Button from '@mui/material/Button';
import './button.css';
export default function ChatButton({text}) {
  return (
    <Button className='button' variant="outlined">
      {text}
    </Button>
  );
}
