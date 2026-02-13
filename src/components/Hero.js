"use client";
import { Box, Typography, Button, Container } from '@mui/material';
import { motion } from 'framer-motion';
import HeroScene from './HeroScene';

export default function Hero() {
  return (
    <Box sx={{ position: 'relative', height: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
      <HeroScene />
      <Container sx={{ zIndex: 1, position: 'relative' }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }}>
          <Typography variant="overline" sx={{ color: 'primary.main', letterSpacing: 4 }}>
            Design & Construction Excellence
          </Typography>
          <Typography variant="h1" sx={{ fontSize: { xs: '3rem', md: '5.5rem' }, mb: 2, lineHeight: 1 }}>
            Modern Luxury <br /> <span style={{ fontWeight: 200, fontStyle: 'italic' }}>Architected.</span>
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, mt: 4 }}>
            <Button variant="contained" size="large" sx={{ bgcolor: 'primary.main', color: 'black' }}>Book a Stay</Button>
            <Button variant="outlined" size="large" sx={{ borderColor: 'white', color: 'white' }}>View Portfolio</Button>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
}