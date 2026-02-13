"use client";
import { useState } from 'react';
import { Modal, Box, Typography, TextField, Button, Grid, Slider } from '@mui/material';

const style = {
  position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
  width: { xs: '90%', md: 600 }, bgcolor: 'background.paper', border: '1px solid #C5A059',
  boxShadow: 24, p: 6, backdropFilter: 'blur(10px)',
};

export default function BookingSystem({ open, handleClose, roomPrice = 1200 }) {
  const [nights, setNights] = useState(1);

  return (
    <Modal open={open} onClose={handleClose}>
      <Box sx={style}>
        <Typography variant="h4" sx={{ mb: 4, fontFamily: 'serif' }}>Secure Your Stay</Typography>
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <TextField fullWidth label="Full Name" variant="standard" />
          </Grid>
          <Grid item xs={12} md={6}>
             <TextField fullWidth type="date" label="Arrival" InputLabelProps={{ shrink: true }} variant="standard" />
          </Grid>
          <Grid item xs={12} md={6}>
             <Typography gutterBottom>Nights: {nights}</Typography>
             <Slider value={nights} onChange={(e, v) => setNights(v)} min={1} max={14} color="primary" />
          </Grid>
          <Grid item xs={12} sx={{ mt: 2, p: 2, bgcolor: 'rgba(197, 160, 89, 0.1)' }}>
             <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography>Total Investment:</Typography>
                <Typography variant="h5" color="primary">${roomPrice * nights}</Typography>
             </Box>
          </Grid>
          <Grid item xs={12}>
            <Button fullWidth variant="contained" sx={{ mt: 2 }} onClick={handleClose}>CONFIRM BOOKING</Button>
          </Grid>
        </Grid>
      </Box>
    </Modal>
  );
}