'use client'
import React from "react";
import Link from "next/link";

import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
} from "@mui/material";

function ProductCard({
  product,
}: any) {
  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        width: "38vh",
        flexDirection: "column",
      }}
    >
      <CardMedia
        component="img"
        height="200"
        image={product.thumbnail}
      />

      <CardContent
        sx={{
          flexGrow: 1,
        }}
      >
        <Typography
          variant="h6"
          sx={{
            height: 64,
            overflow: "hidden",
          }}
        >
          {product.title}
        </Typography>

        <Typography>
          ${product.price}
        </Typography>

        <Typography>
          Rating: {product.rating}
        </Typography>

        <Typography>
          {product.category}
        </Typography>

        <Button
          component={Link}
          href={`/products/${product.id}`}
          variant="contained"
          sx={{ mt: 2 }}
        >
          View
        </Button>
      </CardContent>
    </Card>
  );
}

export default React.memo(ProductCard);