"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { loginAction } from "@/action/auth.action";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

const LoginFormComponent = () => {
  const [loginError, setLoginError] = useState("");
  const [showToast, setShowToast] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data) => {
    setLoginError("");
    try {
      const res = await loginAction(data);
      if (res?.error) {
        setLoginError("Login failed. Please check your email and password.");
        return;
      }
      setShowToast(true);
      setTimeout(() => {
        window.location.href = "/";
      }, 1500);
    } catch (error) {
      setLoginError("Login failed. Please try again.");
    }
  };

  return (
    <>
      {showToast && (
        <div className="fixed inset-x-0 top-6 z-50 flex justify-center px-4">
          <div className="flex items-center gap-3 rounded-xl bg-lime-400 px-6 py-3.5 shadow-lg">
            <svg
              className="size-5 shrink-0 text-gray-900"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <p className="text-sm font-semibold text-gray-900">
              Signed in successfully! Redirecting…
            </p>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-5" noValidate>
        {loginError && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {loginError}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700">Email Address</label>
          <input
            {...register("email")}
            type="email"
            placeholder="you@example.com"
            className={`mt-1 w-full rounded-xl border px-4 py-3 text-sm outline-none transition ${
              errors.email
                ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                : "border-gray-200 focus:border-lime-400 focus:ring-lime-400/20"
            }`}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Password</label>
          <input
            {...register("password")}
            type="password"
            placeholder="········"
            className={`mt-1 w-full rounded-xl border px-4 py-3 text-sm outline-none transition ${
              errors.password
                ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
                : "border-gray-200 focus:border-lime-400 focus:ring-lime-400/20"
            }`}
          />
          {errors.password && (
            <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting || showToast}
          className="w-full rounded-xl bg-lime-400 px-4 py-3 text-sm font-semibold text-gray-900 transition hover:bg-lime-300 disabled:opacity-50"
        >
          {isSubmitting ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </>
  );
};

export default LoginFormComponent;