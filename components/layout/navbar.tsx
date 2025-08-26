"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Key, LogOut, User, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import type { User as UserType } from "@/lib/api"
import {useI18n} from "@/i18n-context";

export function Navbar({ isDashboard }: { isDashboard: boolean }) {  const [user, setUser] = useState<UserType | null>(null)
  const { theme, setTheme } = useTheme()
  const router = useRouter()
  const { t, language, setLanguage } = useI18n()

  const current = language === "pt-BR"
    ? { code: "br", label: "Português" }
    : { code: "us", label: "English" }


  useEffect(() => {
    const userData = localStorage.getItem("keyra_user")
    if (userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  const handleLogout = () => {
    localStorage.removeItem("keyra_token")
    localStorage.removeItem("keyra_user")
    router.push("/")
  }

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
          <div
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => router.push("/dashboard")}
          >
              <div className="p-1.5 bg-blue-600 rounded-md">
                  <Key className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold">Keyra</span>
          </div>

        {/* User Menu */}
        <div className="flex items-center gap-2">
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="outline" className="w-25 justify-between">
                        {current.label}
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => setLanguage("pt-BR")}>
                        Português
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => setLanguage("en-US")}>
                        English
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
          <Button variant="ghost" size="sm" onClick={toggleTheme} className="h-9 w-9 p-0">
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>

            {
                isDashboard && (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                                <Avatar className="h-8 w-8">
                                    <AvatarFallback className="bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300">
                                        {user?.name?.charAt(0).toUpperCase() || "U"}
                                    </AvatarFallback>
                                </Avatar>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="w-56" align="end">
                            <div className="flex items-center justify-start gap-2 p-2">
                                <div className="flex flex-col space-y-1 leading-none">
                                    <p className="font-medium">{user?.name}</p>
                                    <p className="text-xs text-muted-foreground">{user?.email}</p>
                                </div>
                            </div>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem>
                                <User className="mr-2 h-4 w-4" />
                                Profile
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={handleLogout}>
                                <LogOut className="mr-2 h-4 w-4" />
                                Sign out
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                )
            }
        </div>
      </div>
    </nav>
  )
}
