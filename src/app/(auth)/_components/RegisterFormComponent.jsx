"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";
import { registerService } from "@/service/auth.service";

const registerSchema = z.object({
  name: z.string().nonempty("Full name is required"),
  email: z.string().nonempty("Email is required").email("Invalid email"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  birthdate: z.string().nonempty("Birthdate is required"),
});

export default function RegisterFormComponent() {
  const [registerError, setRegisterError] = useState("");
  const [showToast, setShowToast] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      birthdate: "",
    },
  });

  const onSubmit = async (data) => {
    setRegisterError("");
    try {
      const nameParts = data.name.trim().split(" ");
      const firstName = nameParts[0];
      const lastName = nameParts.slice(1).join(" ") || nameParts[0];
      await registerService({
        firstName,
        lastName,
        email: data.email,
        password: data.password,
        birthDate: data.birthdate,
      });
      setShowToast(true);
      setTimeout(() => {
        window.location.href = "/login";
      }, 1500);
    } catch (error) {
      setRegisterError(error.message || "Registration failed. Please try again.");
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
              Account created! Redirecting to login…
            </p>
          </div>
        </div>
      )}

      <form className="mt-8 space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
        {registerError && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            {registerError}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700">Full name</label>
          <input
            type="text"
            {...register("name")}
            placeholder="Jane Doe"
            className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition ${
              errors.name
                ? "border-red-500 focus:border-red-500"
                : "border-gray-200 ring-lime-400/20 focus:border-lime-400 focus:ring-2"
            }`}
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Email</label>
          <input
            type="email"
            {...register("email")}
            placeholder="you@example.com"
            className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition ${
              errors.email
                ? "border-red-500 focus:border-red-500"
                : "border-gray-200 ring-lime-400/20 focus:border-lime-400 focus:ring-2"
            }`}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Password</label>
          <input
            type="password"
            {...register("password")}
            placeholder="········"
            className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition ${
              errors.password
                ? "border-red-500 focus:border-red-500"
                : "border-gray-200 ring-lime-400/20 focus:border-lime-400 focus:ring-2"
            }`}
          />
          {errors.password && (
            <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Birthdate</label>
          <input
            type="date"
            {...register("birthdate")}
            className={`mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-sm outline-none transition ${
              errors.birthdate
                ? "border-red-500 focus:border-red-500"
                : "border-gray-200 ring-lime-400/20 focus:border-lime-400 focus:ring-2"
            }`}
          />
          {errors.birthdate && (
            <p className="mt-1 text-sm text-red-600">{errors.birthdate.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting || showToast}
          className="w-full rounded-xl bg-lime-400 px-4 py-3 text-sm font-semibold text-gray-900 transition hover:bg-lime-300 disabled:opacity-50"
        >
          {isSubmitting ? "Creating account..." : "Create account"}
        </button>
      </form>
    </>
  );
}