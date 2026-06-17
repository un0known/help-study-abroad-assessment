"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
} from "@mui/material";

import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function ProductDetails() {
  const params = useParams();

  const [product, setProduct] = useState<any>(null);
  

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await fetch(
        `https://dummyjson.com/products/${params.id}`
      );

      const data = await res.json();

      setProduct(data);
    };

    fetchProduct();
  }, [params.id]);

  if (!product)
    return <h2>Loading...</h2>;

  return (
    <ProtectedRoute>
      <Card
        sx={{
          maxWidth: 900,
          mx: "auto",
          mt: 4,
          p: 2,
        }}
      >
        <Box
          component="img"
          src={product.thumbnail}
          alt={product.title}
          sx={{
            width: "100%",
            maxHeight: 400,
            objectFit: "contain",
          }}
        />

        <CardContent>
          <Typography variant="h4">
            {product.title}
          </Typography>

          <Typography sx={{ mt: 2 }}>
            {product.description}
          </Typography>

          <Typography sx={{ mt: 2 }}>
            Price: ${product.price}
          </Typography>

          <Typography>
            Rating: {product.rating}
          </Typography>

          <Typography>
            Category:
            {product.category}
          </Typography>

          <Button
            component={Link}
            href="/products"
            sx={{ mt: 2 }}
          >
            Back To Products
          </Button>
        </CardContent>
      </Card>
    </ProtectedRoute>
  );
}