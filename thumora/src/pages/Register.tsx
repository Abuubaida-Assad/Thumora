import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import { Mail, Lock, User, Eye, EyeOff, Sparkles } from "lucide-react";
import { Input } from "../components/ui/Input";
import { Button } from "../components/ui/Button";
import { GlowEffect } from "../components/ui/GlowEffect";
import { useAuth } from "../context/AuthContext";
import { cn } from "../lib/cn";

const registerSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().min(1, "Email is required").email("Invalid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type RegisterForm = z.infer<typeof registerSchema>;

function getPasswordStrength(password: string): { score: number; label: string; color: string } {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  const labels = ["Weak", "Fair", "Good", "Strong"];
  const colors = ["bg-red-500", "bg-yellow-500", "bg-blue-500", "bg-green-500"];
  return {
    score: Math.min(score, 4),
    label: labels[Math.min(score - 1, 3)] || "Weak",
    color: colors[Math.min(score - 1, 3)] || "bg-red-500",
  };
}

export default function Register() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [password, setPassword] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
  });

  const strength = getPasswordStrength(password);

  const onSubmit = async (data: RegisterForm) => {
    setIsLoading(true);
    try {
      await registerUser(data.name, data.email, data.password);
      toast.success("Welcome to Thumora!");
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
            <Link
              to="/login"
              className="flex-1 rounded-lg py-2.5 text-sm font-semibold text-[#94A3B8] text-center hover:text-white transition-colors"
            >
              Sign In
            </Link>
            <button
              type="button"
              className="flex-1 rounded-lg py-2.5 text-sm font-semibold bg-[#2563EB] text-white"
            >
              Sign Up
            </button>
          </div>

          <div className="flex flex-col gap-3 mb-6">
            <button
              type="button"
              onClick={() => toast("Google sign up coming soon!", { icon: "🔜" })}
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
          </div>

          <div className="mb-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-white/[0.08]" />
            <span className="text-xs text-[#94A3B8]">or continue with email</span>
            <div className="h-px flex-1 bg-white/[0.08]" />
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input
              label="Name"
              type="text"
              placeholder="Alex Creator"
              icon={<User size={16} />}
              error={errors.name?.message}
              {...register("name")}
            />
            <Input
              label="Email"
              type="email"
              placeholder="alex@thumora.ai"
              icon={<Mail size={16} />}
              error={errors.email?.message}
              {...register("email")}
            />
            <div>
              <div className="relative">
                <Input
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  icon={<Lock size={16} />}
                  error={errors.password?.message}
                  {...register("password", {
                    onChange: (e) => setPassword(e.target.value),
                  })}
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
              {password && (
                <div className="mt-2">
                  <div className="mb-1 flex gap-1">
                    {[1, 2, 3, 4].map((level) => (
                      <div
                        key={level}
                        className={cn("h-1 flex-1 rounded-full", level <= strength.score ? strength.color : "bg-white/[0.08]")}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-[#94A3B8]">{strength.label}</p>
                </div>
              )}
            </div>
            <Input
              label="Confirm Password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              icon={<Lock size={16} />}
              error={errors.confirmPassword?.message}
              {...register("confirmPassword")}
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full"
              disabled={isLoading}
              icon={isLoading ? undefined : <Sparkles size={18} />}
            >
              {isLoading ? "Creating account..." : "Create Account"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-[#94A3B8]">
            Already have an account?{" "}
            <Link to="/login" className="font-medium text-[#60A5FA] hover:text-[#3B82F6]">
              Sign in
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
