"use client";
import React from "react";
import z, { file } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  PasswordInput,
  PasswordInputStrengthChecker,
} from "@/components/ui/password-input";

const signUpSchema = z.object({
  name: z.string().min(1),
  email: z.email().min(1),
  password: z.string().min(6),
});

type SignUpFrom = z.infer<typeof signUpSchema>;

function SignUpTab() {
  const form = useForm<SignUpFrom>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
    mode: "onChange",
  });

  function handleSignUp(data: SignUpFrom) {
    console.log(data);
  }
  return (
    <Form {...form}>
      <form
        className="space-y-4 mt-5"
        onSubmit={form.handleSubmit(handleSignUp)}
      >
        {/* name */}
        <FormField
          name="name"
          control={form.control}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input
                  placeholder="enter your name"
                  type="username"
                  {...field}
                />
              </FormControl>
            </FormItem>
          )}
        />
        {/* email */}
        <FormField
          name="email"
          control={form.control}
          render={({ field }) => (
            <FormItem>
              <FormLabel>email</FormLabel>
              <FormControl>
                <Input placeholder="enter you email" type="email" {...field} />
              </FormControl>
            </FormItem>
          )}
        />
        {/* Password */}
        <FormField
          name="password"
          control={form.control}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <PasswordInput placeholder="enter your password" {...field}>
                  <PasswordInputStrengthChecker />
                </PasswordInput>
              </FormControl>
            </FormItem>
          )}
        />
      </form>
    </Form>
  );
}

export default SignUpTab;
