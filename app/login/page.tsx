"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Icon from "@/components/Icon";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("alex.designer");
  const [password, setPassword] = useState("••••••••");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleLogin = (e?: React.FormEvent) => {
    e?.preventDefault();
    setSubmitting(true);
    setTimeout(() => router.push("/dashboard"), 400);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface text-on-surface font-body px-sm">
      <div className="w-full max-w-md p-md bg-surface-container-lowest rounded-xl shadow-card border border-surface-variant">
        <div className="text-center mb-xl">
          <div className="flex justify-center items-center gap-2 mb-sm">
            <Icon
              name="account_balance_wallet"
              filled
              className="text-[32px] text-primary-container"
            />
            <span className="font-h2 text-h2 text-on-surface">TestBank</span>
          </div>
          <h1 className="font-h3 text-h3 text-text-primary mb-xs">
            Welcome Back
          </h1>
          <p className="font-body text-body text-text-secondary">
            Securely log in to manage your money on the go.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-sm">
          <div>
            <label
              className="block font-label text-label text-text-tertiary mb-micro"
              htmlFor="username"
            >
              Username or Email
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              placeholder="Enter your username"
              className="w-full h-[48px] px-sm bg-surface-container-lowest border border-border-light rounded focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent font-body text-body text-on-surface"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-micro">
              <label
                className="block font-label text-label text-text-tertiary"
                htmlFor="password"
              >
                Password
              </label>
              <button
                type="button"
                onClick={() => alert("Password reset link would be sent.")}
                className="font-caption text-caption text-secondary hover:underline"
              >
                Forgot password?
              </button>
            </div>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                placeholder="Enter your password"
                className="w-full h-[48px] px-sm pr-12 bg-surface-container-lowest border border-border-light rounded focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent font-body text-body text-on-surface"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center text-text-secondary hover:text-on-surface"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                <Icon name={showPassword ? "visibility_off" : "visibility"} />
              </button>
            </div>
          </div>

          <div className="pt-sm">
            <button
              type="submit"
              disabled={submitting}
              className="w-full h-[48px] bg-primary-container text-on-primary-container font-button text-button rounded-lg shadow-card hover:shadow-card-hover hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 disabled:opacity-70"
            >
              {submitting ? "Signing in…" : "Log In"}
            </button>
          </div>
        </form>

        <div className="flex items-center my-md">
          <div className="flex-grow border-t border-surface-variant" />
          <span className="mx-sm font-caption text-caption text-text-secondary">
            or
          </span>
          <div className="flex-grow border-t border-surface-variant" />
        </div>

        <button
          type="button"
          onClick={handleLogin}
          className="w-full h-[48px] bg-transparent border border-border-light text-text-secondary font-button text-button rounded-lg flex items-center justify-center gap-xs hover:bg-surface-container transition-colors"
        >
          <Icon name="fingerprint" />
          Log in with Biometrics
        </button>

        <div className="text-center mt-xl">
          <p className="font-body text-body text-text-secondary">
            Don&rsquo;t have an account?{" "}
            <button
              type="button"
              onClick={() => alert("Sign-up flow not in prototype scope.")}
              className="text-text-primary font-bold hover:underline decoration-primary-container decoration-[3px] underline-offset-4 transition-all"
            >
              Sign Up
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
