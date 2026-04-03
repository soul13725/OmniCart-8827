"use client";

import { useSearchParams } from "next/navigation";
import { FormEvent, useState } from "react";

import { forgotPassword, resetPassword } from "@/lib/api";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function ForgotPasswordPage() {
  const searchParams = useSearchParams();
  const uid = searchParams.get("uid");
  const token = searchParams.get("token");
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      if (uid && token) {
        await resetPassword({ uid, token, new_password: newPassword });
        setMessage("Password reset complete. You can now sign in.");
      } else {
        await forgotPassword(email);
        setMessage("If the account exists, a password reset email has been sent.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-shell flex min-h-[70vh] items-center justify-center py-12">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-black">{uid && token ? "Reset password" : "Forgot password"}</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit}>
            {uid && token ? (
              <Input
                type="password"
                placeholder="New password"
                value={newPassword}
                onChange={(event) => setNewPassword(event.target.value)}
                required
              />
            ) : (
              <Input
                type="email"
                placeholder="Enter your account email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            )}
            {message ? <p className="text-sm text-primary">{message}</p> : null}
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Please wait..." : uid && token ? "Update password" : "Send reset link"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
