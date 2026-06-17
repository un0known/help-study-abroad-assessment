'use client'
import Link from "next/link";
import { Button, Container, Typography, Box } from "@mui/material";


export default function Home() {
  return (
    <Container maxWidth="md">
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          gap: 3,
        }}
      >
        <Typography variant="h2" sx={{
          fontWeight: "bold",
        }}>
          Admin Dashboard
        </Typography>

        <Typography variant="h6" color="text.secondary">
          User and Product Management System built with
          Next.js, TypeScript, Material UI, Zustand and NextAuth.
        </Typography>

        <Box
          sx={{
            display: "flex",
            gap: 2,
            mt: 2,
          }}
        >
          <Button
            component={Link}
            href="/login"
            variant="contained"
          >
            Login
          </Button>

          <Button
            component={Link}
            href="/users"
            variant="outlined"
          >
            Users
          </Button>

          <Button
            component={Link}
            href="/products"
            variant="outlined"
          >
            Products
          </Button>
        </Box>
      </Box>
    </Container>
  );
}
