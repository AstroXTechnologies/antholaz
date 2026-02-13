"use client";

import React, { useState, useEffect, useRef } from 'react';
import { 
  Box, Container, Typography, Button, Grid, Card, CardContent, 
  Stack, TextField, Modal, Slider, Avatar, Divider, AppBar, Toolbar, Tabs, Tab, useMediaQuery
} from '@mui/material';
import { 
  Pool, Spa, Restaurant, FitnessCenter, ArrowForward, Instagram, LinkedIn, Twitter, 
  Engineering, Architecture, Public, AutoAwesome, KeyboardArrowDown, 
  CalendarMonth, RoomService, VerifiedUser, Search, MeetingRoom, Hotel
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Float, PerspectiveCamera } from '@react-three/drei';
import { createTheme, ThemeProvider, CssBaseline } from '@mui/material';

// --- LUXURY THEME CONFIGURATION ---
const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#C5A059', light: '#E2C285', dark: '#8E6D2E' },
    background: { default: '#050505', paper: '#0A0A0A' },
    text: { primary: '#FFFFFF', secondary: '#999999' },
  },
  typography: {
    fontFamily: '"Inter", sans-serif',
    h1: { fontWeight: 900, letterSpacing: '-0.05em', fontFamily: '"Playfair Display", serif' },
    h2: { fontWeight: 800, letterSpacing: '-0.03em', fontFamily: '"Playfair Display", serif' },
    h5: { fontFamily: '"Playfair Display", serif', fontWeight: 600 },
    button: { letterSpacing: '0.25em', fontWeight: 700, fontSize: '0.7rem' },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 0, padding: '16px 36px', transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)' },
      },
    },
  },
});

// --- 3D INTERACTIVE HERO COMPONENT ---
function Hero3D() {
  return (
    <Box sx={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none', opacity: 0.6 }}>
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} />
        <ambientLight intensity={1} />
        <pointLight position={[10, 10, 10]} intensity={1.5} color="#C5A059" />
        <Float speed={4} rotationIntensity={1.5} floatIntensity={2}>
          <Sphere args={[1, 100, 200]} scale={2.8}>
            <MeshDistortMaterial color="#C5A059" speed={3} distort={0.5} wireframe />
          </Sphere>
        </Float>
      </Canvas>
    </Box>
  );
}

export default function LuxeMasterPage() {
  const [loading, setLoading] = useState(true);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [nights, setNights] = useState(1);
  const [activeTab, setActiveTab] = useState(0);
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      {/* 1. CINEMATIC LOADER */}
      <AnimatePresence>
        {loading && (
          <motion.div 
            exit={{ opacity: 0 }}
            style={{ 
              position: 'fixed', inset: 0, zIndex: 9999, background: '#050505', 
              display: 'flex', alignItems: 'center', justifyContent: 'center' 
            }}
          >
            <Box sx={{ textAlign: 'center' }}>
              <motion.div initial={{ width: 0 }} animate={{ width: '300px' }} transition={{ duration: 1.5 }} style={{ height: '1px', background: '#C5A059', margin: '0 auto' }} />
              <Typography variant="overline" sx={{ mt: 3, color: 'primary.main', letterSpacing: 15, fontWeight: 900 }}>L&A GLOBAL</Typography>
            </Box>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. NAVIGATION */}
      <AppBar position="fixed" sx={{ bgcolor: 'rgba(5,5,5,0.8)', backdropFilter: 'blur(25px)', borderBottom: '1px solid rgba(197, 160, 89, 0.15)', boxShadow: 'none' }}>
        <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, md: 8 } }}>
          <Typography variant="h5" sx={{ fontWeight: 900, letterSpacing: 4, color: 'primary.main', textTransform: 'uppercase' }}>Luxe</Typography>
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 6 }}>
            {['The Vision', 'Innovation', 'Suites', 'Contact'].map((item) => (
              <Typography key={item} variant="button" sx={{ cursor: 'pointer', '&:hover': { color: 'primary.main' }, transition: '0.3s' }}>{item}</Typography>
            ))}
          </Box>
          <Button variant="contained" color="primary" onClick={() => setBookingOpen(true)}>Book Now</Button>
        </Toolbar>
      </AppBar>

      <Box sx={{ overflowX: 'hidden' }}>
        
        {/* 3. IMMERSIVE HERO WITH MOCKUP */}
        <Box sx={{ height: '100vh', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
          <Box sx={{ 
            position: 'absolute', inset: 0, zIndex: 0,
            backgroundImage: 'url("https://images.unsplash.com/photo-1600607687940-477a4a6b19e5?q=80&w=2070")',
            backgroundSize: 'cover', backgroundPosition: 'center', filter: 'brightness(0.25) contrast(1.1)'
          }} />
          <Hero3D />
          <Container sx={{ position: 'relative', zIndex: 10, textAlign: 'center' }}>
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.2, duration: 1.5 }}>
              <Typography variant="overline" color="primary" sx={{ letterSpacing: 12, mb: 3, display: 'block' }}>Architectural Sovereignty</Typography>
              <Typography variant="h1" sx={{ fontSize: { xs: '3rem', md: '7vmax' }, mb: 4, lineHeight: 0.85 }}>Luxury Meets <br /> <span style={{ fontWeight: 200, fontStyle: 'italic', color: '#fff' }}>The Infinite.</span></Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} justifyContent="center" sx={{ mt: 6 }}>
                <Button variant="contained" color="primary" sx={{ px: 8 }} onClick={() => setBookingOpen(true)}>Explore Rooms</Button>
                <Button variant="outlined" sx={{ color: 'white', borderColor: 'white', '&:hover': { color: 'primary.main', borderColor: 'primary.main' } }}>View Portfolio</Button>
              </Stack>
            </motion.div>
          </Container>
          <Box sx={{ position: 'absolute', bottom: 40, left: '50%', transform: 'translateX(-50%)', opacity: 0.4 }}>
            <KeyboardArrowDown sx={{ fontSize: '3rem' }} />
          </Box>
        </Box>

        {/* 4. TECHNICAL EXCELLENCE GRID */}
        <Box sx={{ py: 15, bgcolor: 'background.default', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <Container>
            <Grid container spacing={4}>
              {[
                { icon: <Architecture />, title: "Visionary BIM", desc: "Advanced 5D structural modeling for absolute precision." },
                { icon: <Engineering />, title: "Core Synthesis", desc: "Proprietary alloy frames sourced for longevity." },
                { icon: <Public />, title: "Global Assets", desc: "Icons in Dubai, London, New York, and Singapore." },
                { icon: <AutoAwesome />, title: "Gold Standard", desc: "The definitive benchmark in ultra-luxury living." }
              ].map((item, i) => (
                <Grid item xs={12} sm={6} md={3} key={i}>
                  <Box sx={{ p: 5, bgcolor: '#0D0D0D', border: '1px solid rgba(255,255,255,0.05)', height: '100%', transition: '0.4s', '&:hover': { transform: 'translateY(-10px)', borderColor: 'primary.main' } }}>
                    <Box sx={{ color: 'primary.main', mb: 3 }}>{item.icon}</Box>
                    <Typography variant="h6" sx={{ mb: 2, fontWeight: 700 }}>{item.title}</Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.8 }}>{item.desc}</Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* 5. NEW: THE RESERVATION WIDGETS SECTION */}
        <Box sx={{ py: { xs: 10, md: 20 }, bgcolor: '#0D0D0D', borderTop: '1px solid rgba(197, 160, 89, 0.2)' }}>
          <Container>
            <Box sx={{ textAlign: 'center', mb: 12 }}>
              <Typography variant="overline" color="primary" sx={{ letterSpacing: 8 }}>Concierge</Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: '2.5rem', md: '4rem' } }}>The Art of Arrival</Typography>
              <Typography variant="body1" color="text.secondary" sx={{ maxWidth: '600px', mx: 'auto', mt: 3 }}>
                Experience a seamless transition from architectural appreciation to bespoke residency.
              </Typography>
            </Box>

            <Grid container spacing={6} justifyContent="center">
              {/* WIDGET 1: SELECTION */}
              <Grid item xs={12} md={4}>
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
                  <Box sx={{ 
                    p: 4, bgcolor: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(20px)', 
                    border: '1px solid rgba(197, 160, 89, 0.3)', minHeight: '450px', 
                    display: 'flex', flexDirection: 'column', textAlign: 'center'
                  }}>
                    <Stack alignItems="center" spacing={2} sx={{ mb: 4 }}>
                      <CalendarMonth sx={{ fontSize: '4rem', color: 'primary.main' }} />
                      <Typography variant="h5">1. Space & Time</Typography>
                    </Stack>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 5 }}>
                      Select your check-in dates and duration. Our dynamic inventory updates in real-time to show architectural availability.
                    </Typography>
                    <Box sx={{ bgcolor: 'rgba(0,0,0,0.5)', p: 3, border: '1px solid rgba(255,255,255,0.1)' }}>
                      <TextField fullWidth type="date" label="Check In" InputLabelProps={{ shrink: true }} variant="standard" sx={{ mb: 2 }} />
                      <Typography variant="caption" color="primary">NIGHTS: {nights}</Typography>
                      <Slider value={nights} min={1} max={14} onChange={(e,v)=>setNights(v)} color="primary" />
                    </Box>
                  </Box>
                </motion.div>
              </Grid>

              {/* WIDGET 2: CURATION */}
              <Grid item xs={12} md={4}>
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
                  <Box sx={{ 
                    p: 4, bgcolor: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(20px)', 
                    border: '1px solid rgba(197, 160, 89, 0.3)', minHeight: '450px',
                    display: 'flex', flexDirection: 'column', textAlign: 'center'
                  }}>
                    <Stack alignItems="center" spacing={2} sx={{ mb: 4 }}>
                      <Hotel sx={{ fontSize: '4rem', color: 'primary.main' }} />
                      <Typography variant="h5">2. Legacy Choice</Typography>
                    </Stack>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 5 }}>
                      Curate your suite type. From industrial lofts to panorama penthouses, choose the space that fits your lifestyle.
                    </Typography>
                    <Stack direction="row" spacing={2} justifyContent="center" sx={{ mt: 'auto' }}>
                      <Box sx={{ p: 2, border: '1px solid gold', opacity: 1 }}><Pool fontSize="small" /></Box>
                      <Box sx={{ p: 2, border: '1px solid #333', opacity: 0.4 }}><Spa fontSize="small" /></Box>
                      <Box sx={{ p: 2, border: '1px solid #333', opacity: 0.4 }}><FitnessCenter fontSize="small" /></Box>
                    </Stack>
                    <Typography variant="caption" sx={{ mt: 2, color: 'primary.main' }}>AMENITIES SELECTED</Typography>
                  </Box>
                </motion.div>
              </Grid>

              {/* WIDGET 3: CONFIRMATION */}
              <Grid item xs={12} md={4}>
                <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}>
                  <Box sx={{ 
                    p: 4, bgcolor: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(20px)', 
                    border: '1px solid rgba(197, 160, 89, 0.3)', minHeight: '450px',
                    display: 'flex', flexDirection: 'column', textAlign: 'center'
                  }}>
                    <Stack alignItems="center" spacing={2} sx={{ mb: 4 }}>
                      <VerifiedUser sx={{ fontSize: '4rem', color: 'primary.main' }} />
                      <Typography variant="h5">3. Final Seal</Typography>
                    </Stack>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 5 }}>
                      Finalize your architectural sanctuary through our encrypted global gateway.
                    </Typography>
                    <Box sx={{ mt: 'auto', p: 3, border: '1px solid rgba(197, 160, 89, 0.5)', bgcolor: 'rgba(197, 160, 89, 0.05)' }}>
                      <Typography variant="subtitle2" gutterBottom>TOTAL VALUATION</Typography>
                      <Typography variant="h4" color="primary" sx={{ fontWeight: 900 }}>${1200 * nights}</Typography>
                    </Box>
                    <Button variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>Secure Stay</Button>
                  </Box>
                </motion.div>
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* 6. SIGNATURE SUITES GRID */}
        <Box sx={{ py: 20, bgcolor: 'background.default' }}>
          <Container>
            <Stack direction="row" justifyContent="space-between" alignItems="flex-end" sx={{ mb: 10 }}>
              <Box>
                <Typography variant="overline" color="primary">The Collection</Typography>
                <Typography variant="h2">Signature Suites</Typography>
              </Box>
              {!isMobile && <Button variant="text" endIcon={<ArrowForward />} color="primary">Explore All</Button>}
            </Stack>
            <Grid container spacing={6}>
              {[
                { name: "Royal Panorama", price: 1850, img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b" },
                { name: "Industrial Loft", price: 1100, img: "https://images.unsplash.com/photo-1590490359683-658d3d23f972" },
                { name: "Obsidian Garden", price: 3200, img: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461" }
              ].map((room, i) => (
                <Grid item xs={12} md={4} key={i}>
                  <Box sx={{ bgcolor: '#0D0D0D', border: '1px solid rgba(255,255,255,0.05)', position: 'relative' }}>
                    <Box sx={{ overflow: 'hidden' }}>
                      <motion.img whileHover={{ scale: 1.05 }} transition={{ duration: 0.6 }} src={room.img} style={{ width: '100%', height: '480px', objectFit: 'cover', opacity: 0.9 }} />
                    </Box>
                    <Box sx={{ p: 4 }}>
                      <Typography variant="h5" sx={{ mb: 1 }}>{room.name}</Typography>
                      <Typography color="primary" variant="h6" sx={{ mb: 3 }}>${room.price} / NIGHT</Typography>
                      <Button fullWidth variant="outlined" color="primary" onClick={() => setBookingOpen(true)}>Book Residence</Button>
                    </Box>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* 7. LEGACY TIMELINE */}
        <Box sx={{ py: 20, bgcolor: '#050505' }}>
          <Container maxWidth="md">
            <Typography variant="h2" align="center" sx={{ mb: 12 }}>Our Evolution</Typography>
            {[
              { year: "1994", text: "Founded as a boutique London architectural studio." },
              { year: "2006", text: "Completed the first hyper-luxury skyscraper in Dubai." },
              { year: "2018", text: "Global expansion into AI-driven structural engineering." },
              { year: "2025", text: "Pioneering the first carbon-negative luxury resorts." }
            ].map((item, i) => (
              <motion.Box key={i} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} sx={{ display: 'flex', mb: 8, borderLeft: '1px solid #C5A059', pl: 5 }}>
                <Typography variant="h3" color="primary" sx={{ mr: 6, minWidth: '160px', fontWeight: 200 }}>{item.year}</Typography>
                <Typography variant="h6" sx={{ fontWeight: 300, color: 'text.secondary', alignSelf: 'center' }}>{item.text}</Typography>
              </motion.Box>
            ))}
          </Container>
        </Box>

        {/* 8. TESTIMONIALS */}
        <Box sx={{ py: 15, bgcolor: '#080808' }}>
          <Container>
            <Grid container spacing={4}>
              {[
                { name: "Julian Voss", role: "CEO, NexaGroup", text: "The engineering team at L&A doesn't just build, they invent new ways of living." },
                { name: "Elena Grey", role: "Critic, ArchDigest", text: "Every residence is a masterpiece of light, sound, and structural art." }
              ].map((t, i) => (
                <Grid item xs={12} md={6} key={i}>
                  <Box sx={{ p: { xs: 5, md: 8 }, bgcolor: '#0D0D0D', border: '1px solid rgba(255,255,255,0.03)' }}>
                    <Typography variant="h4" sx={{ mb: 4, fontWeight: 300, fontStyle: 'italic', opacity: 0.8 }}>{t.text}</Typography>
                    <Stack direction="row" spacing={3} alignItems="center">
                      <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56, color: '#000' }}>{t.name[0]}</Avatar>
                      <Box>
                        <Typography variant="h6">{t.name}</Typography>
                        <Typography variant="caption" color="primary">{t.role}</Typography>
                      </Box>
                    </Stack>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* 9. FINAL CTA */}
        <Box sx={{ py: 25, textAlign: 'center', bgcolor: 'primary.main', color: '#000' }}>
          <Container maxWidth="md">
            <Typography variant="h2" sx={{ mb: 3 }}>Begin Your Legacy.</Typography>
            <Typography variant="h6" sx={{ mb: 6, fontWeight: 300, opacity: 0.8 }}>Partner with global leaders in luxury architectural innovation.</Typography>
            <Button variant="contained" sx={{ bgcolor: 'black', color: 'white', px: 10, '&:hover': { bgcolor: '#222' } }}>Start Consultation</Button>
          </Container>
        </Box>

        {/* 10. PREMIUM FOOTER */}
        <Box sx={{ py: 12, bgcolor: '#000', borderTop: '1px solid #111' }}>
          <Container>
            <Grid container spacing={10}>
              <Grid item xs={12} md={6}>
                <Typography variant="h4" color="primary" sx={{ mb: 3, fontWeight: 900, letterSpacing: 5 }}>L&A</Typography>
                <Typography variant="body2" sx={{ maxWidth: '400px', color: 'text.secondary', lineHeight: 2.5 }}>
                  A premier international collective of architects, structural engineers, and luxury experts redefining the skyline of the next century.
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Stack direction={{ xs: 'column', md: 'row' }} spacing={8} justifyContent={{ md: 'flex-end' }}>
                  <Box>
                    <Typography variant="overline" color="primary">Inquiries</Typography>
                    <Typography variant="body2" sx={{ mt: 2 }}>london@luxe-arch.com</Typography>
                    <Typography variant="body2">dubai@luxe-arch.com</Typography>
                  </Box>
                  <Box>
                    <Typography variant="overline" color="primary">Social</Typography>
                    <Stack direction="row" spacing={3} sx={{ mt: 2 }}>
                      <Instagram /> <LinkedIn /> <Twitter />
                    </Stack>
                  </Box>
                </Stack>
              </Grid>
            </Grid>
            <Divider sx={{ my: 10, borderColor: 'rgba(255,255,255,0.05)' }} />
            <Typography variant="caption" color="text.secondary" align="center" display="block">© 2025 LUXE & ARCHITECTURE GLOBAL. ALL RIGHTS RESERVED.</Typography>
          </Container>
        </Box>

        {/* GLOBAL RESERVATION MODAL */}
        <Modal open={bookingOpen} onClose={() => setBookingOpen(false)}>
          <Box sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: { xs: '95%', md: 550 }, bgcolor: '#0A0A0A', p: { xs: 4, md: 8 }, border: '1px solid #C5A059', outline: 'none', boxShadow: '0 0 50px rgba(197, 160, 89, 0.2)' }}>
            <Typography variant="h4" sx={{ mb: 5, fontFamily: 'serif' }}>Reservation Request</Typography>
            <Stack spacing={4}>
              <TextField fullWidth label="Full Name" variant="standard" color="primary" />
              <TextField fullWidth label="Check In" type="date" InputLabelProps={{ shrink: true }} variant="standard" />
              <Box>
                <Typography variant="caption" color="primary">Nights: {nights}</Typography>
                <Slider value={nights} onChange={(e, v) => setNights(v)} min={1} max={21} color="primary" />
              </Box>
              <Button fullWidth variant="contained" size="large" onClick={() => setBookingOpen(false)}>Confirm Interest</Button>
            </Stack>
          </Box>
        </Modal>

      </Box>
    </ThemeProvider>
  );
}