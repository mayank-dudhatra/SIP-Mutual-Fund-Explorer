"use client";

import { useEffect, useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableRow, Typography, Box, CircularProgress } from "@mui/material";
import { formatPercent } from "../lib/utils";

// Helper to determine text color for returns
const getReturnColor = (value) => {
  if (value > 0) return "success.main"; // Green for positive returns
  if (value < 0) return "error.main";   // Red for negative returns
  return "text.primary";               // Default color
};

export default function ReturnsTable({ code }) {
  const [returns, setReturns] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchReturns(period) {
      const res = await fetch(`/api/scheme/${code}/returns?period=${period}`);
      if (!res.ok) {
        throw new Error(`Failed to fetch returns for period ${period}`);
      }
      return res.json();
    }

    Promise.all(["1m", "3m", "6m", "1y"].map(fetchReturns))
      .then(setReturns)
      .catch((err) => {
        console.error("Error fetching returns:", err);
        setError(err.message);
      })
      .finally(() => setLoading(false));

  }, [code]);
  
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '150px' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Typography color="error" align="center" variant="body2" sx={{ my: 2 }}>
        Error: {error}
      </Typography>
    );
  }

  return (
    <Table size="small">
      <TableHead>
        <TableRow>
          <TableCell sx={{ fontWeight: 'bold' }}>Period</TableCell>
          <TableCell align="right" sx={{ fontWeight: 'bold' }}>Simple Return</TableCell>
          <TableCell align="right" sx={{ fontWeight: 'bold' }}>Annualized</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {["1m", "3m", "6m", "1y"].map((p, i) => (
          <TableRow key={p} hover>
            <TableCell>{p.toUpperCase()}</TableCell>
            <TableCell align="right">
              <Typography color={getReturnColor(returns[i]?.simpleReturn)}>
                {formatPercent(returns[i]?.simpleReturn)}
              </Typography>
            </TableCell>
            <TableCell align="right">
              <Typography color={getReturnColor(returns[i]?.annualizedReturn)}>
                {returns[i]?.annualizedReturn
                  ? formatPercent(returns[i].annualizedReturn)
                  : "-"}
              </Typography>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}