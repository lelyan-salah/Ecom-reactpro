import AuthHeader from "@/components/auth/AuthHeader";
import LoginForm from "@/components/auth/login-form";
import Container from "@/components/layout/Container";

const Login = () => {
  return (
    <div className="min-h-[60vh] flex items-center pt-20 pb-28">
      <Container className="flex justify-center">
        <div className="w-full max-w-md space-y-6">
          <AuthHeader title="Log in to Exclusive" subtitle="Enter your details below" />
          <LoginForm />
        </div>
      </Container>
    </div>
  );
};

export default Login;
