import * as React from 'react';
import Button from '@mui/material/Button';
import './button.css';
import { useNavigate } from 'react-router-dom';
export default function ChatButton({text}) {
 
  const navigate = useNavigate();
  return (
    <Button onClick = { () => navigate("/chat")} className='button' variant="outlined">
      {text}
    </Button>
  );
}
