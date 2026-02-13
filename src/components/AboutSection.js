"use client";
import { Box, Grid, Typography, Container, Stack } from '@mui/material';
import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

const Counter = ({ val, title }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref);

  useEffect(() => {
    if (inView) {
      let start = 0;
      const end = val;
      const duration = 2000;
      let timer = setInterval(() => {
        start += Math.ceil(end / 100);
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else setCount(start);
      }, duration / 100);
    }
  }, [inView, val]);

  return (
    <Box ref={ref} sx={{ textAlign: 'center' }}>
      <Typography variant="h3" color="primary" sx={{ fontWeight: 700 }}>{count}+</Typography>
      <Typography variant="overline" color="text.secondary">{title}</Typography>
    </Box>
  );
};

export default function AboutSection() {
  return (
    <Container sx={{ py: 20 }}>
      <Grid container spacing={10} alignItems="center">
        <Grid item xs={12} md={6}>
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
            <Typography variant="overline" color="primary" sx={{ letterSpacing: 4 }}>Our Legacy</Typography>
            <Typography variant="h2" sx={{ my: 3 }}>Architecting the Future of Luxury</Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 4, lineHeight: 1.8 }}>
              For over three decades, we have defined the intersection of structural precision and high-end hospitality. 
              Our buildings aren't just hotels; they are monuments to the art of living.
            </Typography>
            <Stack direction="row" spacing={5}>
              <Counter val={25} title="Years Experience" />
              <Counter val={140} title="Global Projects" />
              <Counter val={12} title="Awards Won" />
            </Stack>
          </motion.div>
        </Grid>
        <Grid item xs={12} md={6}>
          <Box sx={{ position: 'relative', height: '600px', width: '100%', overflow: 'hidden' }}>
             <motion.img 
               initial={{ scale: 1.2 }} whileInView={{ scale: 1 }} transition={{ duration: 1.5 }}
               src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2070"
               style={{ width: '100%', height: '100%', objectFit: 'cover' }}
             />
             <Box sx={{ position: 'absolute', bottom: -20, left: -20, p: 4, bgcolor: 'primary.main', width: '200px', height: '200px', display: { xs: 'none', md: 'flex' }, alignItems: 'center', justifyContent: 'center' }}>
                <Typography color="black" variant="h6" align="center">WORLD CLASS DESIGN</Typography>
             </Box>
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}