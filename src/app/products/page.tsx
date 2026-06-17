"use client";

import {
    Grid,
    Card,
    CardMedia,
    CardContent,
    Typography,
    TextField,
    Pagination,
    Button,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
} from "@mui/material";

import Link from "next/link";

import { useCallback, useEffect, useState, useMemo } from "react";

import { useProductStore } from "@/store/productStore";
import ProtectedRoute from "@/components/ProtectedRoute";
import ProductCard from "@/components/ProductCard";

export default function ProductsPage() {
    const {
        products,
        categories,
        total,
        fetchProducts,
        fetchCategories,
    } = useProductStore();

    console.log(categories);

    const [page, setPage] = useState(1);
    const [category, setCategory] = useState("")
    const [search, setSearch] = useState("");

    const handleSearchChange =
        useCallback(
            (
                e: React.ChangeEvent<HTMLInputElement>
            ) => {
                setSearch(e.target.value);
            },
            []
        );

    const memoizedProducts =
        useMemo(() => {
            return products;
        }, [products]);

    useEffect(() => {
        fetchProducts(
            10,
            (page - 1) * 10,
            search,
            category
        );
    }, [page, search, category, fetchProducts,]);

    useEffect(() => {
        fetchCategories();
    }, [fetchCategories]);

    return (
        <ProtectedRoute>
            <div style={{
                padding: 20, background: "#f5f5f5",
                minHeight: "100vh",
            }}>
                <Typography
                    variant="h4"
                    mb={2}
                    style={{ color: "black" }}
                >
                    Products
                </Typography>

                <TextField
                    label="Search Product"
                    fullWidth
                    sx={{ mb: 3 }}
                    value={search}
                    onChange={handleSearchChange}
                />
                <FormControl
                    fullWidth
                    sx={{ mb: 3 }}
                >
                    <InputLabel>
                        Category
                    </InputLabel>

                    <Select
                        value={category}
                        label="Category"
                        onChange={(e) =>
                            setCategory(
                                e.target.value
                            )
                        }
                    >
                        <MenuItem value="">
                            All Categories
                        </MenuItem>

                        {categories.map(
                            (cat: any) => (
                                <MenuItem
                                    key={cat.slug}
                                    value={cat.slug}
                                >
                                    {cat.name}
                                </MenuItem>
                            )
                        )}
                    </Select>
                </FormControl>

                <Grid
                    container

                    spacing={3}
                >
                    {memoizedProducts.map(
                        (product) => (
                            <Grid
                                item xs={12} sm={6} md={4}
                                key={product.id}
                            >
                                <ProductCard product={product} />
                            </Grid>
                        )   
                    )}
                </Grid>

                <Pagination
                    sx={{ mt: 4 }}
                    page={page}
                    count={Math.ceil(total / 10)}
                    onChange={(
                        _,
                        value
                    ) =>
                        setPage(value)
                    }
                />
            </div>
        </ProtectedRoute>
    );
}