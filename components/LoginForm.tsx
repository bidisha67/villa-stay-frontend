"use client";

import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useForm } from "react-hook-form";
import { LoginRules } from "@/lib/login.rules";
import { TextField } from "./TextField";

export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginRules>({
    resolver: classValidatorResolver(LoginRules),
    mode: "onTouched",
    defaultValues: { email: "", password: "" },
  });

  // Runs only when every rule passes.
  function onValid() {
    alert("Ready to send to backend");
  }

  return (
    <form noValidate onSubmit={handleSubmit(onValid)} className="mt-8 space-y-5">
      <TextField
        label="Email"
        type="email"
        autoComplete="email"
        field={register("email")}
        error={errors.email?.message}
      />
      <TextField
        label="Password"
        type="password"
        autoComplete="current-password"
        field={register("password")}
        error={errors.password?.message}
      />
      <button
        type="submit"
        className="h-12 w-full cursor-pointer rounded-lg bg-pool font-semibold text-white hover:bg-pool-light"
      >
        Log in
      </button>
    </form>
  );
}