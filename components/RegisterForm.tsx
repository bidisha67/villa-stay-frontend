"use client";

import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useForm } from "react-hook-form";
import { RegisterRules } from "@/lib/register.rules";
import { TextField } from "./TextField";

export function RegisterForm() {
  const {
    register,
    handleSubmit,
    getValues,
    trigger,
    formState: { errors },
  } = useForm<RegisterRules>({
    resolver: classValidatorResolver(RegisterRules),
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      username: "",
      phoneNumber: "",
      password: "",
      confirmPassword: "",
    },
  });

  // Runs only when every rule passes.
  function onValid() {
    alert("Ready to send to backend");
  }

  // If the password changes later, check "Confirm password" again.
  const passwordField = register("password", {
    onChange: () => {
      if (getValues("confirmPassword")) trigger("confirmPassword");
    },
  });

  return (
    <form noValidate onSubmit={handleSubmit(onValid)} className="mt-8 space-y-5">
      <TextField
        label="Full name"
        autoComplete="name"
        field={register("name")}
        error={errors.name?.message}
      />
      <TextField
        label="Email"
        type="email"
        autoComplete="email"
        field={register("email")}
        error={errors.email?.message}
      />
      <TextField
        label="Username"
        autoComplete="username"
        field={register("username")}
        error={errors.username?.message}
      />
      <TextField
        label="Phone number"
        type="tel"
        autoComplete="tel-national"
        field={register("phoneNumber")}
        error={errors.phoneNumber?.message}
      />
      <TextField
        label="Password"
        type="password"
        autoComplete="new-password"
        field={passwordField}
        error={errors.password?.message}
      />
      <TextField
        label="Confirm password"
        type="password"
        autoComplete="new-password"
        field={register("confirmPassword")}
        error={errors.confirmPassword?.message}
      />
      <button
        type="submit"
        className="h-12 w-full cursor-pointer rounded-lg bg-pool font-semibold text-white hover:bg-pool-light"
      >
        Create account
      </button>
    </form>
  );
}