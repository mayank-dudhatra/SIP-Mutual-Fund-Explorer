// src/app/scheme/[code]/page.jsx
"use client";

"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
  Container,
  Typography,
  Card,
  CardContent,
  Grid,
  Divider,
  Box,
  CircularProgress,
} from "@mui/material";
import NavChart from "../../../components/NavChart";
import ReturnsTable from "../../../components/ReturnsTable";
import SIPCalculator from "../../../components/SIPCalculator";
import TimelineIcon from '@mui/icons-material/Timeline';

export default function SchemeDetailPage() {
  const { code } = useParams();
  const [scheme, setScheme] = useState(null); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (code) {
      fetch(`/api/scheme/${code}`)
        .then((res) => {
          if (!res.ok) {
            throw new Error(`Failed to fetch scheme data (Status: ${res.status})`);
          }
          return res.json();
        })
        .then((data) => {
          setScheme(data);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Error fetching scheme:", err);
          setError(err.message);
          setLoading(false);
        });
    }
  }, [code]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Container sx={{ mt: 4 }}>
        <Typography color="error" align="center" variant="h6">
          Error: {error}
        </Typography>
      </Container>
    );
  }
  
  if (!scheme || !scheme.meta) {
    return (
      <Container sx={{ mt: 4 }}>
        <Typography color="error" align="center" variant="h6">
          Scheme not found or no data available.
        </Typography>
      </Container>
    );
  }

  const { meta, navHistory } = scheme;

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <TimelineIcon fontSize="large" color="primary" sx={{ mr: 2 }} />
        <Box>
          <Typography variant="h4" fontWeight="bold">
            {meta.schemeName}
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            {meta.fundHouse} • {meta.category} • {meta.plan}
          </Typography>
        </Box>
      </Box>
      <Divider sx={{ my: 2 }} />

      <Grid container spacing={4}>
        {/* NAV Chart - Larger on all screens */}
        <Grid item xs={12}>
          <Card elevation={3}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                NAV History
              </Typography>
              {navHistory && (
                <Box sx={{ height: 400, width: '100%' }}>
                  <NavChart data={navHistory.slice(0, 365).reverse()} />
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Returns Table & SIP Calculator in a row */}
        <Grid item xs={12} md={6}>
          <Card elevation={3}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Historical Returns
              </Typography>
              <ReturnsTable code={meta.schemeCode} />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Box sx={{ display: 'flex', justifyContent: 'center', height: '100%' }}>
            <SIPCalculator code={meta.schemeCode} />
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
}