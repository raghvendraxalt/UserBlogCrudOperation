"use client";

import { useEffect, useState } from "react";
import { api, setToken } from "../../utils/api";
import {
  Container,
  Card,
  CardContent,
  CardActions,
  Button,
  Typography,
} from "@mui/material";

export default function Blogs() {
  const [blogs, setBlogs] = useState([]);

  // Fetch Blogs
  const fetchBlogs = async () => {
    try {
      const res = await api.get("/blogs");
      setBlogs(res.data);
    } catch (err) {
    }
  };

  useEffect(() => {
    // Load token on client side ONLY
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      if (token) setToken(token);
    }

    fetchBlogs(); // now this will include Authorization header
  }, []);

  // Delete Blog
  // Delete Blog
const handleDelete = async (id: string) => {
  try {
    await api.delete(`/blogs/${id}`);
    alert("Blog deleted successfully!");
    fetchBlogs();
  } catch (err: any) {
    if (err.response?.status === 403) {
      alert("❌ You cannot delete another user's blog!");
    } else {
      alert("Something went wrong while deleting the blog.");
    }
  }
};


  // Edit Blog
  const handleEdit = (id: string) => {
    window.location.href = `/blogs/edit/${id}`;
  };

  // View Blog
  const handleView = (id: string) => {
    window.location.href = `/blogs/${id}`;
  };

  
  return (
    <Container sx={{ mt: 4 }}>
      {blogs.map((blog: any) => (
        <Card key={blog.id} sx={{ mb: 3, p: 2 }}>
          <CardContent>
            <Typography variant="h5" gutterBottom>
              {blog.title}
            </Typography>
            <Typography variant="body1">{blog.content}</Typography>
          </CardContent>

          <CardActions sx={{ gap: 2 }}>
            <Button variant="contained" color="primary" onClick={() => handleEdit(blog.id)}>
              Edit
            </Button>

            <Button variant="contained" color="error" onClick={() => handleDelete(blog.id)}>
              Delete
            </Button>

            <Button variant="contained" onClick={() => handleView(blog.id)}>
              View
            </Button>
          </CardActions>
        </Card>
      ))}
    </Container>
  );
}
