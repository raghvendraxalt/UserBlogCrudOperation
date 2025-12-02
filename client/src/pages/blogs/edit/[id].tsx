"use client";

import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { api, loadToken } from "../../../utils/api";
import { TextField, Button, Container } from "@mui/material";

export default function EditBlog() {
   const router = useRouter();
  const { id } = router.query;

  const [blog, setBlog] = useState<any>(null);
  const [form, setForm] = useState({ title: "", content: "" });

  useEffect(() => {
    loadToken();  // <-- VERY IMPORTANT

    if (id) {
      api.get(`/blogs/${id}`).then(res => {
        setBlog(res.data);
        setForm({
          title: res.data.title,
          content: res.data.content,
        });
      });
    }
  }, [id]);

  const updateBlog = async () => {
    try {
      await api.put(`/blogs/${id}`, form);
      alert("Blog updated!");
      router.push("/blogs");
    } catch (err: any) {
      console.error(err);
      alert("403: You cannot edit this blog!");
    }
  };

  if (!blog) return <p>Loading...</p>;

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <h2>Edit Blog</h2>

      <TextField
        fullWidth
        label="Title"
        sx={{ my: 2 }}
        value={form.title}
        onChange={e => setForm({ ...form, title: e.target.value })}
      />

      <TextField
        fullWidth
        label="Content"
        multiline
        rows={4}
        sx={{ mb: 2 }}
        value={form.content}
        onChange={e => setForm({ ...form, content: e.target.value })}
      />

      <Button variant="contained" onClick={updateBlog}>
        Update Blog
      </Button>
    </Container>
  );
}
