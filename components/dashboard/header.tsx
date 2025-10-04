"use client"

import { Bell, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

interface HeaderProps {
  user: {
    email?: string
    user_metadata?: {
      full_name?: string
    }
  }
}

export function Header({ user }: HeaderProps) {
  const fullName = user.user_metadata?.full_name || user.email || "User"
  const initials = fullName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)

  return (
    <header className="flex h-16 items-center justify-between border-b border-zinc-800 bg-black px-6">
      <div className="flex flex-1 items-center gap-4">
        <div className="relative w-96">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <Input
            type="search"
            placeholder="Search projects, tasks, or ask AI..."
            className="w-full border-zinc-800 bg-zinc-900 pl-10 text-white placeholder:text-zinc-500"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="relative text-zinc-400 hover:bg-zinc-900 hover:text-white">
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-indigo-600" />
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="gap-2 hover:bg-zinc-900">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-indigo-600 text-xs text-white">{initials}</AvatarFallback>
              </Avatar>
              <span className="text-sm text-white">{fullName}</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 border-zinc-800 bg-zinc-950">
            <DropdownMenuLabel className="text-zinc-400">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium text-white">{fullName}</p>
                <p className="text-xs text-zinc-500">{user.email}</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-zinc-800" />
            <DropdownMenuItem className="text-zinc-300 focus:bg-zinc-900 focus:text-white">Profile</DropdownMenuItem>
            <DropdownMenuItem className="text-zinc-300 focus:bg-zinc-900 focus:text-white">Settings</DropdownMenuItem>
            <DropdownMenuItem className="text-zinc-300 focus:bg-zinc-900 focus:text-white">Billing</DropdownMenuItem>
            <DropdownMenuSeparator className="bg-zinc-800" />
            <DropdownMenuItem asChild>
              <form action="/api/auth/signout" method="post" className="w-full">
                <button type="submit" className="w-full text-left text-zinc-300 focus:bg-zinc-900 focus:text-white">
                  Sign out
                </button>
              </form>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
