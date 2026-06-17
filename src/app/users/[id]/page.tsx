"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import {
  Card,
  CardContent,
  Typography,
  Button,
} from "@mui/material";

import Link from "next/link";

export default function UserDetails() {
  const params = useParams();

  const [user, setUser] =
    useState<any>(null);

  useEffect(() => {
    const fetchUser = async () => {
      const res = await fetch(
        `https://dummyjson.com/users/${params.id}`
      );

      const data =
        await res.json();

      setUser(data);
    };

    fetchUser();
  }, [params.id]);

  if (!user)
    return <h2>Loading...</h2>;

  return (
    <Card sx={{ maxWidth: 600, m: 4 }}>
      <CardContent>
        <Typography variant="h4">
          {user.firstName}{" "}
          {user.lastName}
        </Typography>

        <Typography>
          Email: {user.email}
        </Typography>

        <Typography>
          Phone: {user.phone}
        </Typography>

        <Typography>
          Gender: {user.gender}
        </Typography>

        <Typography>
          Company:
          {user.company?.name}
        </Typography>

        <Button
          component={Link}
          href="/users"
          sx={{ mt: 2 }}
        >
          Back To Users
        </Button>
      </CardContent>
    </Card>
  );
}