"use client";

import { Box, Typography, Button, Container, Grid, Card, CardContent, CircularProgress } from '@mui/material';
import Link from 'next/link';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import SearchIcon from '@mui/icons-material/Search';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
// FIX: Import CalculateIcon to resolve the ReferenceError
import CalculateIcon from '@mui/icons-material/Calculate'; 
import FundCard from '../components/FundCard'; 
import { useState, useEffect } from 'react';

export default function HomePage() {
  const [featuredFunds, setFeaturedFunds] = useState([]);
  const [loadingFeatured, setLoadingFeatured] = useState(true);

  // Example: Fetch a few funds to display as featured
  // In a real application, you might have a dedicated API endpoint for featured funds
  useEffect(() => {
    async function fetchFeaturedFunds() {
      setLoadingFeatured(true);
      try {
        // Fetching the first 3 funds as a placeholder for "featured"
        const res = await fetch(`/api/mf?page=1&limit=3`);
        const data = await res.json();
        setFeaturedFunds(data.funds || []);
      } catch (error) {
        console.error("Error fetching featured funds:", error);
      } finally {
        setLoadingFeatured(false);
      }
    }
    fetchFeaturedFunds();
  }, []);

  return (
    <Box>
      {/* Hero Section */}
      <Box 
        sx={{ 
          bgcolor: 'primary.main', 
          color: 'primary.contrastText', 
          py: 12, 
          textAlign: 'center',
          background: 'linear-gradient(135deg, #64B5F6 30%, #42A5F5 90%)', // Gradient background
          boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        }}
      >
        <Container maxWidth="md">
          <TrendingUpIcon sx={{ fontSize: 80, mb: 2 }} />
          <Typography variant="h3" component="h1" fontWeight="bold" gutterBottom>
            Mutual Fund Explorer
          </Typography>
          <Typography variant="h6" component="p" sx={{ mb: 4, opacity: 0.9 }}>
            Your gateway to smart investments. Explore, analyze, and compare mutual funds with ease.
          </Typography>
          <Button 
            variant="contained" 
            color="secondary" 
            size="large" 
            endIcon={<ArrowForwardIcon />} 
            component={Link} 
            href="/funds"
            sx={{ 
              px: 4, 
              py: 1.5, 
              fontSize: '1.1rem',
              fontWeight: 'bold',
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: '0 6px 20px rgba(0,0,0,0.2)',
              }
            }}
          >
            Explore All Funds
          </Button>
        </Container>
      </Box>

      {/* About Section */}
      <Container maxWidth="md" sx={{ py: 8 }}>
        <Typography variant="h4" component="h2" align="center" fontWeight="bold" gutterBottom>
          What We Offer
        </Typography>
        <Grid container spacing={4} sx={{ mt: 4 }}>
          <Grid item xs={12} md={4}>
            <Card elevation={3} sx={{ p: 3, textAlign: 'center', height: '100%', borderRadius: 2 }}>
              <SearchIcon color="primary" sx={{ fontSize: 50, mb: 2 }} />
              <Typography variant="h6" gutterBottom fontWeight="bold">
                Comprehensive Search
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Dive deep into thousands of mutual fund schemes with our intuitive search.
              </Typography>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card elevation={3} sx={{ p: 3, textAlign: 'center', height: '100%', borderRadius: 2 }}>
              <TrendingUpIcon color="primary" sx={{ fontSize: 50, mb: 2 }} />
              <Typography variant="h6" gutterBottom fontWeight="bold">
                Detailed Analytics
              </Typography>
              <Typography variant="body1" color="text.secondary">
                View NAV history, historical returns, and key fund details at a glance.
              </Typography>
            </Card>
          </Grid>
          <Grid item xs={12} md={4}>
            <Card elevation={3} sx={{ p: 3, textAlign: 'center', height: '100%', borderRadius: 2 }}>
              <CalculateIcon color="primary" sx={{ fontSize: 50, mb: 2 }} /> 
              <Typography variant="h6" gutterBottom fontWeight="bold">
                SIP Calculator
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Plan your Systematic Investment Plans and estimate future wealth.
              </Typography>
            </Card>
          </Grid>
        </Grid>
      </Container>

      {/* Featured Funds Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography variant="h4" component="h2" align="center" fontWeight="bold" gutterBottom>
          Featured Funds
        </Typography>
        <Typography variant="subtitle1" align="center" color="text.secondary" mb={5}>
          Handpicked funds to get you started.
        </Typography>
        
        {loadingFeatured ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <Grid container spacing={4}>
            {featuredFunds.length > 0 ? (
              featuredFunds.map((fund) => (
                <Grid item xs={12} sm={6} md={4} key={fund.schemeCode}>
                  <FundCard fund={fund} />
                </Grid>
              ))
            ) : (
              <Grid item xs={12}>
                <Typography align="center" color="text.secondary">
                  No featured funds available. Please check /funds page.
                </Typography>
              </Grid>
            )}
          </Grid>
        )}
      </Container>
    </Box>
  );
}