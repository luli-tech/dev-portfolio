"use client";

import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const sections = [
  { href: "#home", label: "About Me" },
  { href: "#technologies", label: "Core Technologies" },
  { href: "#experience", label: "Career" },
  { href: "#projects", label: "Selected Work" },
  { href: "#education", label: "Education" },
  { href: "#connect", label: "Connect" },
  { href: "#contact", label: "Contact" },
  { href: "/blog", label: "Blog" },
];

type NavigationProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function Navigation({ open, onOpenChange }: NavigationProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Site navigation" className="pointer-events-auto">
      <DropdownMenu modal={false} open={open} onOpenChange={onOpenChange}>
        <DropdownMenuTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Open navigation menu"
            className="h-10 w-10 cursor-pointer rounded-full border bg-background/80 shadow-sm backdrop-blur hover:bg-muted"
          >
            <Menu aria-hidden="true" className="h-5 w-5" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="start"
          sideOffset={8}
          collisionPadding={12}
          className="w-56 rounded-xl p-2"
        >
          {sections.map((section) => (
            <DropdownMenuItem
              key={section.href}
              asChild
              className="min-h-11 cursor-pointer rounded-lg px-3"
            >
              <a href={section.href.startsWith("#") ? `${pathname === "/" ? "" : "/"}${section.href}` : section.href}>
                {section.label}
              </a>
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </nav>
  );
}
