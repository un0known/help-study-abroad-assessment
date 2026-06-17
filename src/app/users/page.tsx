"use client";

import { useCallback, useEffect, useState, useMemo } from "react";
import Link from "next/link";
import Button from "@mui/material/Button";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    Paper,
    Typography,
    TextField,
    Pagination
} from "@mui/material";

import { useUserStore } from "@/store/userStore";
import ProtectedRoute from "@/components/ProtectedRoute";


export default function UsersPage() {

    const [page, setPage] = useState(1)
    const [search, setSearch] = useState("")

    const {
        users,
        total,
        fetchUsers,
    } = useUserStore();
    const handleSearchChange =
        useCallback(
            (
                e: React.ChangeEvent<HTMLInputElement>
            ) => {
                setSearch(e.target.value);
            },
            []
        );
    const memoizedUsers =
        useMemo(() => {
            return users;
        }, [users]);

    useEffect(() => {
        fetchUsers(
            10,
            (page - 1) * 10,
            search
        );
    }, [page, search]);

    return (
        <ProtectedRoute>
            <Paper sx={{ p: 3 }}>
                <Typography
                    variant="h4"
                    style={{marginBottom: "5px"}}
                >
                    Users
                </Typography>

                <TextField
                    label="Search User"
                    fullWidth
                    sx={{ mb: 2 }}
                    value={search}
                    onChange={handleSearchChange}
                />

                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Name</TableCell>
                            <TableCell>Email</TableCell>
                            <TableCell>Gender</TableCell>
                            <TableCell>Phone</TableCell>
                            <TableCell>Company</TableCell>
                            <TableCell>Action</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {memoizedUsers.map((user) => (
                            <TableRow
                                key={user.id}>
                                <TableCell> {user.firstName}{" "} {user.lastName} </TableCell>

                                <TableCell>
                                    {user.email}
                                </TableCell>

                                <TableCell>
                                    {user.gender}
                                </TableCell>

                                <TableCell>
                                    {user.phone}
                                </TableCell>
                                <TableCell>
                                    {user.company?.name}
                                </TableCell>
                                <TableCell>
                                    <Button
                                        component={Link}
                                        href={`/users/${user.id}`}
                                        variant="contained"
                                        size="small"
                                    >
                                        View
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                <Pagination
                    sx={{ mt: 3 }}
                    page={page}
                    count={Math.ceil(total / 10)}
                    onChange={(_, value) =>
                        setPage(value)
                    }
                />
            </Paper>
        </ProtectedRoute>

    );
}