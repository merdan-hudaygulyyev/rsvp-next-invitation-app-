"use client";

import { signIn } from "@/app/actions/auth";
import { useActionState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

async function signInAction(
  prevState: { error: string } | null,
  formData: FormData
) {
  return signIn(prevState, formData);
}

export default function Page() {
  const [state, formaction] = useActionState(signInAction, null);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        action={formaction}
        className="p-8 bg-white rounded-lg shadow-md w-96"
      >
        <h1 className="text-2xl font-bold mb-6 text-center">Admin Login</h1>
        <div className="space-y-4">
          <div>
            <Label className="mb-1" htmlFor="email">
              Email
            </Label>
            <Input type="email" name="email" id="email" required />
          </div>
          <div>
            <Label className="mb-1" htmlFor="password">
              Password
            </Label>
            <Input type="password" name="password" id="password" required />
          </div>
          {/* Error state */}
          {state?.error && (
            <p className="text-red-500 text-sm">{state.error}</p>
          )}
          <Button type="submit" className="w-full">
            Log in
          </Button>
        </div>
      </form>
    </div>
  );
}
