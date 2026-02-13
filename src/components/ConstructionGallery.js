"use client";
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Box, Typography } from '@mui/material';

const projects = [
  { name: "The Zenith Tower", category: "Construction", img: "https://images.unsplash.com/photo-1503387762-592dee58c160" },
  { name: "Azure Residences", category: "Hospitality", img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00" },
  { name: "Golden Gate Hotel", category: "Renovation", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750" },
  { name: "Metropolis Plaza", category: "Urban Development", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab" },
];

export default function ConstructionGallery() {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: targetRef });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-70%"]);

  return (
    <section ref={targetRef} style={{ height: "400vh", background: "#050505" }}>
      <Box sx={{ position: 'sticky', top: 0, height: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <Typography variant="h1" sx={{ position: 'absolute', top: '10%', left: '5%', opacity: 0.05, fontSize: '15rem', pointerEvents: 'none' }}>PROJECTS</Typography>
        <motion.div style={{ x, display: 'flex', gap: '4rem', padding: '0 10%' }}>
          {projects.map((p, i) => (
            <motion.div 
              key={i} 
              whileHover={{ rotateY: 10, rotateX: 5 }} 
              style={{ minWidth: '700px', height: '450px', position: 'relative' }}
            >
              <img src={p.img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(0.5)' }} />
              <Box sx={{ position: 'absolute', bottom: 30, left: 30 }}>
                <Typography variant="h3" sx={{ color: 'white' }}>{p.name}</Typography>
                <Typography variant="overline" sx={{ color: 'primary.main' }}>{p.category}</Typography>
              </Box>
            </motion.div>
          ))}
        </motion.div>
      </Box>
    </section>
  );
}