import Link from "next/link"
import { Button } from "@mai/ui/components/button"
import { Input } from "@mai/ui/components/input"
import { Label } from "@mai/ui/components/label"

export default function SigninPage() {
  return (
    <div className="mx-auto w-full max-w-md space-y-7">
      <div className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight">Welcome back</h1>
        <p className="text-base text-muted-foreground">Sign in to your account to continue.</p>
      </div>
      <form className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" name="password" type="password" autoComplete="current-password" required />
        </div>
        <Button type="submit" className="w-full">Sign in</Button>
      </form>
      <p className="text-center text-sm text-muted-foreground">
        Don&apos;t have an account? <Link href="/signup" className="font-medium text-foreground underline underline-offset-4">Sign up</Link>
      </p>
    </div>
  )
}
