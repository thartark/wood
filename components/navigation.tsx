"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Calculator,
  Package,
  FolderKanban,
  Menu,
  X,
  Ruler,
  Wrench,
  Paintbrush,
  BookOpen,
  Warehouse,
  FileText,
  DollarSign,
  Briefcase,
  Box,
  Hammer,
} from "lucide-react"

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = [
    { href: "/calculators", label: "Calculators", icon: Calculator },
    { href: "/joinery", label: "Joinery", icon: Box },
    { href: "/materials", label: "Materials", icon: Package },
    { href: "/inventory", label: "Inventory", icon: Warehouse },
    { href: "/hardware", label: "Hardware", icon: Wrench },
    { href: "/finishing", label: "Finishing", icon: Paintbrush },
    { href: "/tools", label: "Tools", icon: Hammer },
    { href: "/projects", label: "Projects", icon: FolderKanban },
    { href: "/templates", label: "Templates", icon: FileText },
    { href: "/estimator", label: "Estimator", icon: DollarSign },
    { href: "/business", label: "Business", icon: Briefcase },
    { href: "/reference", label: "Reference", icon: BookOpen },
  ]

  return (
    <nav className="border-b border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Ruler className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-semibold text-foreground">WoodCraft Pro</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <Button variant="ghost" className="gap-2">
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Button>
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="border-t border-border py-4 md:hidden">
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  <Button
                    variant="ghost"
                    className="w-full justify-start gap-2"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </Button>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
