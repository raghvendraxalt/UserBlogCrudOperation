import { useState } from "react";
import { Container, TextField, Button } from "@mui/material";
import { loginSchema, LoginType } from "../validation/loginSchema";
import { api, setToken } from "../utils/api";
import { useRouter } from "next/router";

export default function Login() {
    const router = useRouter();
  const [form, setForm] = useState<LoginType>({ email: "", password: "" });

const submit = async () => {
  const validate = loginSchema.safeParse(form);
  if (!validate.success) return alert("Invalid form input");

  try {
    const res = await api.post("/auth/login", form);

    setToken(res.data.access_token);
    alert("Login success!");
    router.push("/blogs");

  } catch (error: any) {
    // show backend error
    alert(error.response?.data?.message || "Login failed");
  }
};

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <TextField fullWidth label="Email" sx={{ mb: 2 }}
        value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
      />
      <TextField fullWidth label="Password" type="password" sx={{ mb: 2 }}
        value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
      />
      <Button variant="contained" onClick={submit}>Login</Button>
    </Container>
  );
}

