"use client";

"use client";

import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Grid,
  CircularProgress,
  TextField,
  Pagination,
  Box,
  InputAdornment,
} from "@mui/material";
import FundCard from "../../components/FundCard";
import SearchIcon from "@mui/icons-material/Search";

export default function FundsPage() {
  const [funds, setFunds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const limit = 50;

  useEffect(() => {
    async function fetchFunds() {
      setLoading(true);
      try {
        const res = await fetch(`/api/mf?page=${page}&limit=${limit}`);
        const data = await res.json();
        setFunds(data.funds || []);
        setTotalPages(Math.ceil((data.total || 0) / limit));
      } catch (error) {
        console.error("Error fetching funds:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchFunds();
  }, [page]);

  const filteredFunds = funds.filter(
    (fund) =>
      fund.schemeName &&
      fund.schemeName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom align="center" fontWeight="bold">
        Explore Mutual Funds
      </Typography>
      <Typography variant="subtitle1" gutterBottom align="center" color="text.secondary" mb={4}>
        Search and discover various mutual fund schemes.
      </Typography>

      <Box sx={{ maxWidth: 600, mx: 'auto', mb: 4 }}>
        <TextField
          label="Search Funds"
          variant="outlined"
          fullWidth
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
        />
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          <Grid container spacing={3}>
            {filteredFunds.map((fund) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={fund.schemeCode}>
                <FundCard fund={fund} />
              </Grid>
            ))}
          </Grid>

          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <Pagination
              count={totalPages}
              page={page}
              onChange={(_, value) => setPage(value)}
              color="primary"
              size="large"
            />
          </Box>
        </>
      )}
    </Container>
  );
}