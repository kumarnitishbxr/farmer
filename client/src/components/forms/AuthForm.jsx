import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Button from "../ui/Button";
import ErrorState from "../ui/ErrorState";
import InputField from "../ui/InputField";
import SelectField from "../ui/SelectField";

const initialValues = {
  name: "",
  email: "",
  password: "",
};

function AuthForm({ mode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, signup } = useAuth();
  const [formData, setFormData] = useState(initialValues);
  const [role, setRole] = useState("farmer");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const isLogin = mode === "login";

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const submit = async () => {
      setSubmitting(true);
      setError("");

      try {
        if (isLogin) {
          await login({
            email: formData.email,
            password: formData.password,
          });
        } else {
          await signup({
            name: formData.name,
            email: formData.email,
            password: formData.password,
            role,
          });
        }

        navigate(location.state?.from?.pathname || "/dashboard", { replace: true });
      } catch (submitError) {
        setError(submitError.message);
      } finally {
        setSubmitting(false);
      }
    };

    submit();
  };

  return (
    <form className="glass-panel w-full max-w-md p-8" onSubmit={handleSubmit}>
      <p className="text-sm uppercase tracking-[0.3em] text-emerald-400/80">
        {isLogin ? "Welcome Back" : "Create Account"}
      </p>
      <h1 className="mt-3 text-3xl font-semibold text-white">
        {isLogin ? "Access your farm intelligence" : "Join the innovation network"}
      </h1>
      <p className="mt-3 text-sm text-slate-400">
        Manage crops, market prices, inventory, and farm equipment in one place.
      </p>

      <div className="mt-8 space-y-5">
        {!isLogin && (
          <>
            <InputField
              label="Full Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Nitish Kumar"
              required
            />
            <SelectField
              label="Role"
              name="role"
              value={role}
              onChange={(event) => setRole(event.target.value)}
              options={[
                { label: "Farmer", value: "farmer" },
                { label: "Buyer", value: "buyer" },
              ]}
            />
          </>
        )}

        <InputField
          label="Email Address"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="farmer@example.com"
          required
        />

        <InputField
          label="Password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="••••••••"
          helperText="Use a secure password with at least 8 characters."
          required
        />
      </div>

      {error && <div className="mt-6"><ErrorState message={error} /></div>}

      <Button type="submit" className="mt-8 w-full" disabled={submitting}>
        {submitting ? "Please wait..." : isLogin ? "Login" : "Create Account"}
      </Button>

      <p className="mt-5 text-center text-sm text-slate-400">
        {isLogin ? "Don’t have an account?" : "Already have an account?"}{" "}
        <Link
          to={isLogin ? "/signup" : "/login"}
          className="font-medium text-emerald-300 transition hover:text-emerald-200"
        >
          {isLogin ? "Sign up" : "Login"}
        </Link>
      </p>
    </form>
  );
}

export default AuthForm;
