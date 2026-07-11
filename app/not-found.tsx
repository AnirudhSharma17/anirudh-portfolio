import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6 text-center">
      <p className="font-mono text-sm text-violet-400/80">404</p>
      <h1 className="font-display text-3xl font-semibold text-foreground sm:text-4xl">
        This page doesn&apos;t exist.
      </h1>
      <p className="max-w-md text-sm text-foreground/50">
        The page you&apos;re looking for was moved, renamed, or never existed.
      </p>
      <Link href="/">
        <Button>Back to home</Button>
      </Link>
    </div>
  );
}
