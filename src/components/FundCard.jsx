"use client";

import { Card, CardActionArea, CardContent, Typography, Box } from "@mui/material";
import Link from "next/link";
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';

export default function FundCard({ fund }) {
  return (
    <Card
      elevation={2}
      sx={{ 
        borderRadius: 2, 
        transition: 'all 0.3s ease-in-out',
        '&:hover': {
          transform: 'translateY(-5px)',
          boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
        }
      }}
    >
      <Link href={`/scheme/${fund.schemeCode}`} passHref style={{ textDecoration: 'none', color: 'inherit' }}>
        <CardActionArea sx={{ p: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
            <AccountBalanceWalletIcon sx={{ mr: 2, color: 'primary.main' }} />
            <Typography variant="h6" fontWeight="bold">
              {fund.schemeName}
            </Typography>
          </Box>
          <Typography variant="body2" color="text.secondary">
            AMFI Code: {fund.schemeCode}
          </Typography>
        </CardActionArea>
      </Link>
    </Card>
  );
}