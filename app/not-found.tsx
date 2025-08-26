"use client"

import { Button } from "@/components/ui/button"
import { Key, Home, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function NotFound() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800 flex items-center justify-center p-4">
            <div className="w-full max-w-md space-y-8 text-center">
                {/* Logo and Header */}
                <div className="space-y-4">
                    <div className="flex items-center justify-center gap-2 mb-6">
                        <div className="p-2 bg-blue-600 rounded-lg">
                            <Key className="h-6 w-6 text-white" />
                        </div>
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Keyra</h1>
                    </div>

                    {/* 404 Message */}
                    <div className="space-y-2">
                        <h2 className="text-6xl font-bold text-blue-600 dark:text-blue-400">404</h2>
                        <h3 className="text-2xl font-semibold text-slate-900 dark:text-white">Página não encontrada</h3>
                        <p className="text-slate-600 dark:text-slate-400 max-w-sm mx-auto">
                            A página que você está procurando não existe ou foi movida para outro local.
                        </p>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-3">
                    <Link href="/" className="w-full">
                        <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                            <Home className="h-4 w-4 mr-2" />
                            Voltar ao início
                        </Button>
                    </Link>

                    <Button variant="outline" onClick={() => window.history.back()} className="w-full">
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Página anterior
                    </Button>
                </div>
            </div>
        </div>
    )
}
