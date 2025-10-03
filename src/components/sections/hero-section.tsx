import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowDown } from "lucide-react";
import Link from "next/link";

export function HeroSection() {
  return (
    <section id="home" className="container flex h-[calc(100dvh-57px)] items-center">
      <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
          BHAVESH CHOUDHARY
        </h1>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground md:text-xl">
          A passionate full-stack developer turning ideas into elegant and
          functional web applications.
        </p>
        <div className="mt-8 flex gap-4">
          <Link
            href="/#projects"
            className={cn(buttonVariants({ size: "lg", className: "bg-accent hover:bg-accent/90 text-accent-foreground" }))}
          >
            View My Work
            <ArrowDown className="ml-2 h-5 w-5" />
          </Link>
          <Link
            href="/#contact"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            Get In Touch
          </Link>
        </div>
      </div>
    </section>
  );
}
