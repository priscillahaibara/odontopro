"use client";

import Link from "next/link";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [isOpen, setIsOpen] = useState(true);

  const navItems = [
    { href: "#professionals", label: "Professionals" },
  ];

  const NavLinks = () => (
    <>
      {navItems.map((item) => (
        <Button key={item.href} asChild onClick={() => setIsOpen(false)}>
          <Link href={item.href}>{item.label}</Link>
        </Button>
      ))}
    </>
  );

  return (
    <header className="fixed top-0 right-0 left-0 z-999 bg-white px-6 py-4">
      <div className="container mx-auto flex items-center justify-between">
        <Link href="/" className="text-3xl font-bold text-zinc-900">
          Odonto<span className="text-emerald-500">PRO</span>
        </Link>

        <nav className="hidden items-center space-x-4 md:flex">
          <NavLinks />
        </nav>

        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button size="icon" variant="ghost">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>

          <SheetContent side="right" className="z-9999 w-60 bg-white sm:w-75">
            <SheetHeader>
              <SheetTitle>Menu</SheetTitle>

              <SheetDescription>View our links</SheetDescription>

              <nav className="mt-6 flex flex-col space-y-4">
                <NavLinks />
              </nav>
            </SheetHeader>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
