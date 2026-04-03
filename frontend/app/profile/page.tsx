"use client";

import { FormEvent, useEffect, useState } from "react";

import { fetchMe, updateProfile } from "@/lib/api";
import { useAuthGuard } from "@/hooks/use-auth-guard";
import { useAuthStore } from "@/store/auth-store";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";

export default function ProfilePage() {
  const { user, isHydrated } = useAuthGuard();
  const setUser = useAuthStore((state) => state.setUser);
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    phone_number: "",
    address_line_1: "",
    address_line_2: "",
    city: "",
    state: "",
    postal_code: "",
    country: ""
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!user) return;
    fetchMe()
      .then((user) =>
        setForm({
          first_name: user.first_name || "",
          last_name: user.last_name || "",
          phone_number: user.phone_number || "",
          address_line_1: user.address_line_1 || "",
          address_line_2: user.address_line_2 || "",
          city: user.city || "",
          state: user.state || "",
          postal_code: user.postal_code || "",
          country: user.country || ""
        })
      )
      .finally(() => setLoading(false));
  }, [user]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setMessage("");
    try {
      const updatedUser = await updateProfile(form);
      setUser(updatedUser);
      setMessage("Profile updated successfully.");
    } finally {
      setSaving(false);
    }
  };

  if (!isHydrated || loading) {
    return (
      <div className="page-shell flex min-h-[50vh] items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="page-shell py-10">
      <div className="mb-8">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Profile</p>
        <h1 className="mt-2 text-4xl font-black">Manage your SmartMart account</h1>
      </div>
      <Card>
        <CardContent>
          <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
            <Input value={form.first_name} onChange={(event) => setForm((state) => ({ ...state, first_name: event.target.value }))} placeholder="First name" required />
            <Input value={form.last_name} onChange={(event) => setForm((state) => ({ ...state, last_name: event.target.value }))} placeholder="Last name" />
            <Input value={form.phone_number} onChange={(event) => setForm((state) => ({ ...state, phone_number: event.target.value }))} placeholder="Phone number" />
            <div />
            <div className="md:col-span-2">
              <Input value={form.address_line_1} onChange={(event) => setForm((state) => ({ ...state, address_line_1: event.target.value }))} placeholder="Address line 1" />
            </div>
            <div className="md:col-span-2">
              <Input value={form.address_line_2} onChange={(event) => setForm((state) => ({ ...state, address_line_2: event.target.value }))} placeholder="Address line 2" />
            </div>
            <Input value={form.city} onChange={(event) => setForm((state) => ({ ...state, city: event.target.value }))} placeholder="City" />
            <Input value={form.state} onChange={(event) => setForm((state) => ({ ...state, state: event.target.value }))} placeholder="State" />
            <Input value={form.postal_code} onChange={(event) => setForm((state) => ({ ...state, postal_code: event.target.value }))} placeholder="Postal code" />
            <Input value={form.country} onChange={(event) => setForm((state) => ({ ...state, country: event.target.value }))} placeholder="Country" />
            {message ? <p className="text-sm text-primary md:col-span-2">{message}</p> : null}
            <div className="md:col-span-2">
              <Button type="submit" disabled={saving}>
                {saving ? "Saving..." : "Save changes"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
