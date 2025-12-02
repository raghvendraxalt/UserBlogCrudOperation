import { useState } from "react";
import { Container, TextField, Button } from "@mui/material";
import { api } from "../../utils/api";
import { useRouter } from "next/router";

export default function CreateBlog() {
    const router = useRouter();
  const [form, setForm] = useState({ title: "", content: "" });

const submit = async () => {
  const token = localStorage.getItem("token");
  console.log("TOKEN:", token);  // <- CHECK THIS

  try {
    await api.post("/blogs", form, {
      headers: { Authorization: `Bearer ${token}` },
    });

    alert("Blog created!");
    router.push('/blogs')
  } catch (err) {

    alert("Error creating blog (maybe not logged in)");
  }
};


return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <TextField fullWidth label="Title" sx={{ mb: 2 }}
        value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
      />
      <TextField fullWidth label="Content" multiline rows={4} sx={{ mb: 2 }}
        value={form.content} onChange={e => setForm({ ...form, content: e.target.value })}
      />
      <Button variant="contained" onClick={submit}>Create</Button>
    </Container>
  );
}
