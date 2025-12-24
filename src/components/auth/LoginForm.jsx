import { useState } from "react";
import Input from "../ui/forms/Input";
import Button from "../ui/buttons/Button";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login:", { email, password });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input type="text" variant="underline" placeholder="Email or Phone Number" value={email} onChange={(e) => setEmail(e.target.value)} />

      <Input type="password" variant="underline" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />

      <Button type="submit" variant="danger" size="lg" className="w-full">
        Log In
      </Button>
    </form>
  );
};

export default LoginForm;
