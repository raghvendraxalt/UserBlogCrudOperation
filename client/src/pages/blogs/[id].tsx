"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { api, setToken } from "../../utils/api";
import {
  Container,
  Card,
  CardContent,
  Typography,
  Button,
} from "@mui/material";

export default function ViewBlog() {
  const router = useRouter();
  const { id } = router.query;

  const [blog, setBlog] = useState<any>(null);

  // Fetch blog
  const fetchBlog = async () => {
    try {
      const res = await api.get(`/blogs/${id}`);
      setBlog(res.data);
    } catch (err) {
      alert("Failed to load blog");
    }
  };

  useEffect(() => {
    if (!id) return;

    // Ensure token is loaded
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      if (token) setToken(token);
    }

    fetchBlog();
  }, [id]);

  if (!blog) return <p>Loading...</p>;

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Card sx={{ p: 3 }}>
        <CardContent>
          <Typography variant="h6" color="text.secondary">
            Author: {blog?.author?.name}
          </Typography>

          <Typography variant="h4" sx={{ mt: 2 }}>
            {blog.title}
          </Typography>

          <Typography variant="body1" sx={{ mt: 2 }}>
            {blog.content}
          </Typography>
        </CardContent>

        <Button
          variant="contained"
          sx={{ mt: 3 }}
          onClick={() => router.back()}
        >
          Go Back
        </Button>
      </Card>
    </Container>
  );
}
