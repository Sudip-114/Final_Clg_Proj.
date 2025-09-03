import Link from "next/link";
import { Home } from "lucide-react";
import { Button } from "./ui/button";

export function AppHeader({ title }: { title: string }) {
  return (
    <header className="sticky top-0 z-10 w-full bg-background/80 backdrop-blur-sm border-b">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
            <h1 className="font-headline text-2xl font-bold text-primary">Katalogue</h1>
        </Link>
        <h2 className="font-headline text-xl font-semibold text-foreground/80 hidden sm:block">{title}</h2>
        <Button variant="ghost" size="icon" asChild>
            <Link href="/" aria-label="Home">
                <Home className="h-5 w-5" />
            </Link>
        </Button>
      </div>
    </header>
  );
}
