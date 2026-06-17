"use client";

import { useAuthStore } from "@/store/authStore";

export default function Dashboard() {
  const { user, isAuthenticated } =
    useAuthStore();

  return (
    <>
      <h1>Dashboard</h1>

      <pre>
        {JSON.stringify(
          {
            isAuthenticated,
            user,
          },
          null,
          2
        )}
      </pre>
    </>
  );
}