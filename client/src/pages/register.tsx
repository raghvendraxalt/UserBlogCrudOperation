
import { useState } from "react";
import { TextField, Button, Container } from "@mui/material";
import { registerSchema, RegisterType } from "../validation/registerSchema";
import { api } from "../utils/api";
import { useRouter } from "next/router";

export default function Register() {
    const router = useRouter();
  const [form, setForm] = useState<RegisterType>({
    name: "",
    email: "",
    password: "",
  });

  const submit = async () => {
    const result = registerSchema.safeParse(form);
    if (!result.success) return alert("Invalid details");

    await api.post("/auth/register", form);
    alert("Registered!");
    router.push('/login');
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <TextField fullWidth label="Name" sx={{ mb: 2 }}
        value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
      />
      <TextField fullWidth label="Email" sx={{ mb: 2 }}
        value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
      />
      <TextField fullWidth label="Password" type="password" sx={{ mb: 2 }}
        value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
      />
      <Button variant="contained" onClick={submit}>Register</Button>
    </Container>
  );
}
