"use client"

import { useState } from "react"
import { LoginForm } from "@/components/auth/login-form"
import { SignupForm } from "@/components/auth/signup-form"
import { Button } from "@/components/ui/button"
import { Key } from "lucide-react"
import {Navbar} from "@/components/layout/navbar";
import {useI18n} from "@/i18n-context";

export default function AuthPage() {
    const [isLogin, setIsLogin] = useState(true)
    const { t } = useI18n()

    return (
        <div>
            <Navbar isDashboard={false}/>
            <div
                className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center p-4">
                <div className="w-full max-w-md space-y-6">
                    {/* Logo and Header */}
                    <div className="text-center space-y-2">
                        <div className="flex items-center justify-center gap-2 mb-4">
                            <div className="p-2 bg-blue-600 rounded-lg">
                                <Key className="h-6 w-6 text-white"/>
                            </div>
                            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Keyra</h1>
                        </div>
                    </div>

                    {/* Auth Forms */}
                    {isLogin ? <LoginForm/> : <SignupForm/>}

                    {/* Toggle between login/signup */}
                    <div className="text-center">
                        <Button
                            variant="ghost"
                            onClick={() => setIsLogin(!isLogin)}
                            className="text-sm text-muted-foreground hover:text-foreground"
                        >
                            {isLogin ? t("auth.login.signup") : t("auth.signup.login")}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
