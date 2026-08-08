import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { Mail, Lock, Eye, EyeOff, Sparkles } from "lucide-react";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { GlowEffect } from "../components/ui/GlowEffect";
import { useAuth } from "../context/AuthContext";

const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    setIsLoading(true);
    try {
      await login(data.email, data.password);
      toast.success("Welcome back!");
      navigate("/dashboard/generate");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Something went wrong. Try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-[#050816] px-4">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <GlowEffect color="blue" size="xl" className="-top-48 -left-48" />
      <GlowEffect color="blue-light" size="lg" className="-bottom-32 -right-32" />

      <Link
        to="/"
        className="absolute left-6 top-6 text-xl font-extrabold tracking-tight text-white"
      >
        THUMORA
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="glass rounded-2xl p-8">
          <div className="mb-8 flex rounded-xl bg-white/[0.03] p-1">
            <button
              type="button"
              className="flex-1 rounded-lg py-2.5 text-sm font-semibold bg-[#2563EB] text-white"
            >
              Sign In
            </button>
            <Link
              to="/register"
              className="flex-1 rounded-lg py-2.5 text-sm font-semibold text-[#94A3B8] text-center hover:text-white transition-colors"
            >
              Sign Up
            </Link>
          </div>

          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => toast("Google login coming soon!", { icon: "🔜" })}
              className="flex items-center justify-center gap-2 rounded-[14px] border border-white/[0.08] bg-white/[0.03] py-2.5 text-sm font-medium text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M5.266 9.765A7.077 7.077 0 0112 4.909c1.69 0 3.218.6 4.418 1.582L19.91 3C17.782 1.145 15.055 0 12 0 7.27 0 3.198 2.698 1.24 6.65l4.026 3.115z"/>
                <path fill="#34A853" d="M16.04 18.013c-1.09.703-2.474 1.078-4.04 1.078a7.077 7.077 0 01-6.723-4.823l-4.04 3.115A12.004 12.004 0 0012 24c2.933 0 5.735-1.043 7.834-3l-3.794-2.987z"/>
                <path fill="#4A90D9" d="M23.49 12.273c0-.818-.067-1.636-.227-2.273H12v4.546h6.5a5.693 5.693 0 01-2.46 3.727l3.794 2.987C22.024 18.65 23.49 15.286 23.49 12.273z"/>
                <path fill="#FBBC05" d="M5.277 14.268A7.096 7.096 0 014.909 12c0-.796.14-1.564.368-2.268l-4.026-3.115A11.925 11.925 0 000 12c0 1.955.473 3.805 1.317 5.433l3.96-3.165z"/>
              </svg>
              Continue with Google
            </button>
            <button
              type="button"
              onClick={() => toast("GitHub login coming soon!", { icon: "🔜" })}
              className="flex items-center justify-center gap-2 rounded-[14px] border border-white/[0.08] bg-white/[0.03] py-2.5 text-sm font-medium text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
              Continue with GitHub
            </button>
          </div>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-white/[0.08]" />
            <span className="text-xs text-[#94A3B8]">or continue with email</span>
            <div className="h-px flex-1 bg-white/[0.08]" />
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Email"
              type="email"
              placeholder="alex@thumora.ai"
              icon={<Mail size={16} />}
              error={errors.email?.message}
              {...register("email")}
            />
            <div className="relative">
              <Input
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                icon={<Lock size={16} />}
                error={errors.password?.message}
                {...register("password")}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-[34px] text-white/40 hover:text-white"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-[#94A3B8] cursor-pointer">
                <input type="checkbox" className="rounded border-white/[0.12] bg-white/[0.04] accent-[#2563EB]" />
                Remember me
              </label>
              <button type="button" className="text-sm text-[#60A5FA] hover:text-[#3B82F6] transition-colors cursor-pointer">
                Forgot password?
              </button>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              disabled={isLoading}
              icon={isLoading ? undefined : <Sparkles size={18} />}
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-[#94A3B8]">
            Don&apos;t have an account?{" "}
            <Link to="/register" className="font-medium text-[#60A5FA] hover:text-[#3B82F6]">
              Sign up
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
