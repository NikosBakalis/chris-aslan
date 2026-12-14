import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link, NavLink } from 'react-router-dom';

const Header: React.FC = () => {
  return (
    <AppBar position="sticky" sx={{ 
      background: 'linear-gradient(135deg, #1565C0 0%, #0d47a1 100%)',
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      color: 'white'
    }}>
      <Toolbar sx={{ py: 1, flexWrap: 'wrap' }}>
        <Link to="/" style={{ color: 'inherit', textDecoration: 'none' }}>
          <Typography 
            variant="h5" 
            component="div" 
            sx={{ 
              fontWeight: 700,
              letterSpacing: '0.5px',
              '&:hover': {
                opacity: 0.9,
              },
              transition: 'opacity 0.2s',
            }}
          >
            Chris Aslan
          </Typography>
        </Link>
        <Box sx={{ flexGrow: 1 }} />
        <Box component="nav" aria-label="Main navigation" sx={{ display: 'flex' }}>
          {['Books', 'Lectures', 'Tours'].map(label => (
            <Button
              key={label}
              component={NavLink}
              to={`/${label.toLowerCase()}`}
              color="inherit"
              sx={{
                minWidth: 0,
                px: { xs: 1, sm: 2 },
                borderRadius: 0,
                borderBottom: '2px solid transparent',
                '&[aria-current="page"]': { borderBottomColor: 'white', fontWeight: 600 },
                '&:focus-visible': { outline: '2px solid white', outlineOffset: -2 },
              }}
            >
              {label}
            </Button>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
