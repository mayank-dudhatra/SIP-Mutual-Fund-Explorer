"use client";

import { useState } from "react";
import { TextField, Button, Typography, Stack, Card, CardContent, Box } from "@mui/material";
import { formatCurrency, formatPercent } from "../lib/utils";

export default function SIPCalculator({ code }) {
  const [amount, setAmount] = useState(5000);
  const [from, setFrom] = useState("2020-01-01");
  const [to, setTo] = useState("2023-12-31");
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null); 

  const handleCalculate = async () => {
    setError(null); 
    setResult(null); 

    try {
      const res = await fetch(`/api/scheme/${code}/sip`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount, frequency: "monthly", from, to }),
      });
      
      const data = await res.json();

      if (!res.ok || data.error) {
        setError(data.error || `An unknown error occurred (Status: ${res.status})`);
        return; 
      }
      
      setResult(data);
    } catch (e) {
      console.error("Fetch or parsing error:", e);
      setError("A network error occurred. Please check your network or server status.");
    }
  };
  
  // Helper to determine text color for gain/loss
  const getGainLossColor = (value) => {
    if (value > 0) return "success.main"; // Green for gain
    if (value < 0) return "error.main";   // Red for loss
    return "text.primary";               // Default color
  };

  return (
    <Box sx={{ maxWidth: 450, width: '100%' }}>
      <Card elevation={5}> {/* Use elevation for a floating effect */}
        <CardContent>
          <Typography variant="h5" gutterBottom align="center" fontWeight="bold">
            SIP Calculator
          </Typography>
          
          <Stack spacing={3}> {/* Increased spacing for cleaner look */}
            <TextField
              label="SIP Amount"
              type="number"
              value={amount}
              onChange={(e) => setAmount(parseInt(e.target.value))}
              fullWidth
              variant="outlined" 
            />
            <TextField
              label="From"
              type="date"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              fullWidth
              InputLabelProps={{ shrink: true }} // Ensures label is always above date
            />
            <TextField
              label="To"
              type="date"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              fullWidth
              InputLabelProps={{ shrink: true }} // Ensures label is always above date
            />

            <Button variant="contained" size="large" onClick={handleCalculate} sx={{ py: 1.5 }}>
              CALCULATE RETURNS
            </Button>
          </Stack>
          
          {error && (
            <Typography color="error" variant="body1" sx={{ mt: 3, textAlign: 'center' }}>
              Calculation Failed: {error}
            </Typography>
          )}

          {result && (
            <Stack spacing={1} sx={{ mt: 3, p: 2, border: '1px solid', borderColor: 'divider', borderRadius: 1 }}>
              <Typography variant="subtitle1" fontWeight="bold">Investment Summary</Typography>
              
              {/* Output Fields using inline Typography for alignment */}
              <Typography variant="body2">Total Invested: <Typography component="span" fontWeight="bold" sx={{ float: 'right' }}>{formatCurrency(result.totalInvested)}</Typography></Typography>
              <Typography variant="body2">Current Value: <Typography component="span" fontWeight="bold" sx={{ float: 'right' }}>{formatCurrency(result.currentValue)}</Typography></Typography>
              <Typography variant="body2">Total Units: <Typography component="span" fontWeight="bold" sx={{ float: 'right' }}>{result.totalUnits.toFixed(3)}</Typography></Typography>
              
              {/* Gain/Loss with conditional color */}
              <Typography variant="body2" color={getGainLossColor(result.gainLoss)}>
                  Gain/Loss: <Typography component="span" fontWeight="bold" sx={{ float: 'right' }} color="inherit">{formatCurrency(result.gainLoss)}</Typography>
              </Typography>
              
              {/* Returns with conditional color */}
              <Typography variant="body2" color={getGainLossColor(result.absoluteReturn)}>
                  Absolute Return: <Typography component="span" fontWeight="bold" sx={{ float: 'right' }} color="inherit">{formatPercent(result.absoluteReturn)}</Typography>
              </Typography>
              <Typography variant="body2" color={getGainLossColor(result.annualizedReturn)}>
                  Annualized Return: <Typography component="span" fontWeight="bold" sx={{ float: 'right' }} color="inherit">{formatPercent(result.annualizedReturn)}</Typography>
              </Typography>
              
              {/* Period & NAV metadata in smaller caption text */}
              <Box sx={{ borderTop: 1, borderColor: 'divider', pt: 1, mt: 1 }}>
                  <Typography variant="caption" display="block">Period: {result.periodDays} days ({result.periodYears.toFixed(2)} years)</Typography>
                  <Typography variant="caption" display="block">End NAV: {formatCurrency(result.endNAVValue)} (as of {result.endNAVDate})</Typography>
              </Box>
            </Stack>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}