"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

type Language = "pt-BR" | "en-US"

interface I18nContextType {
    language: Language
    setLanguage: (lang: Language) => void
    t: (key: string) => string
}

const I18nContext = createContext<I18nContextType | undefined>(undefined)

const translations = {
    "pt-BR": {
        // Navigation
        "nav.dashboard": "Dashboard",
        "nav.products": "Produtos",
        "nav.logout": "Sair",
        "nav.login": "Entrar",
        "nav.signup": "Cadastrar",

        // Auth
        "auth.login.title": "Entrar no Keyra",
        "auth.login.subtitle": "Entre com suas credenciais para acessar o dashboard",
        "auth.login.email": "Email",
        "auth.login.password": "Senha",
        "auth.login.button": "Entrar",
        "auth.login.signup": "Não tem uma conta? Cadastre-se",
        "auth.signup.title": "Criar Conta",
        "auth.signup.subtitle": "Crie sua conta para começar a gerenciar suas licenças",
        "auth.signup.name": "Nome",
        "auth.signup.name_placeholder": "Insira seu nome completo",
        "auth.signup.email": "Email",
        "auth.signup.email_placeholder": "Insira seu email",
        "auth.signup.password": "Senha",
        "auth.signup.button": "Criar Conta",
        "auth.signup.login": "Já tem uma conta? Entre",
        "auth.signup.success": "Conta criada com sucesso!",
        "auth.signup.tokens": "Seus tokens de acesso:",
        "auth.signup.admin_token": "Token Admin",
        "auth.signup.admin_token_placeholder": "Insira seu token de API",
        "auth.signup.api_token": "Token API",
        "auth.signup.save_tokens": "Salve estes tokens em local seguro!",
        "auth.signup.alert": "Armazene estes tokens com segurança. Use o token Admin para entrar no seu dashboard.",

        // Dashboard
        "dashboard.title": "Dashboard",
        "dashboard.welcome": "Bem-vindo ao Keyra",
        "dashboard.overview": "Visão geral das suas licenças e ativações",
        "dashboard.total_products": "Total de Produtos",
        "dashboard.products_in_account": "Produtos na sua conta",
        "dashboard.total_licenses": "Total de Licenças",
        "dashboard.active_licenses": "Licenças Ativas",
        "dashboard.total_activations": "Total de Ativações",
        "dashboard.generated_licenses": "Licenças geradas",
        "dashboard.currently_active": "Atualmente ativas",
        "dashboard.this_month": "Este mês",
        "dashboard.quick_actions": "Ações Rápidas",
        "dashboard.common_tasks": "Tarefas comuns para você começar",
        "dashboard.new_product": "Novo Produto",
        "dashboard.generate_license": "Gerar Licença",
        "dashboard.view_analytics": "Visualizar Analytics",
        "dashboard.view_products": "Ver Produtos",
        "dashboard.generate_license_subtitle": "Crie uma nova chave de licença",
        "dashboard.new_product_subtitle": "Adicione um novo produto para gerenciar",
        "dashboard.view_analytics_subtitle": "Verifique as estatísticas de ativação",
        "dashboard.recent_activity": "Atividade Recente",
        "dashboard.recent_activity_subtitle": "Últimas ativações de licenças nos seus produtos",
        "dashboard.recent_activity_helper": "As ativações aparecerão aqui assim que os usuários começarem a usar suas licenças",
        "dashboard.no_recent_activity": "Nenhuma atividade recente",
        "dashboard.device": "Nenhuma atividade recente",

        // Products
        "products.title": "Produtos",
        "products.manage_software": "Gerencie seus produtos de software e suas licenças",
        "products.new": "Novo Produto",
        "products.name": "Nome",
        "products.description": "Descrição",
        "products.created": "Criado em",
        "products.actions": "Ações",
        "products.edit": "Editar",
        "products.delete": "Excluir",
        "products.deleting": "Excluindo...",
        "products.view_licenses": "Ver Licenças",
        "products.no_products": "Nenhum produto encontrado",
        "products.product_no_exists": "O produto que você está procurando não existe.",
        "products.create_first": "Crie seu primeiro produto para começar",
        "products.form.title": "Criar Produto",
        "products.form.subtitle": "Adicione um novo produto para gerenciar licenças",
        "products.form.edit_title": "Editar Produto",
        "products.form.name_placeholder": "Nome do produto",
        "products.form.description_placeholder": "Descrição do produto",
        "products.form.create": "Criar Produto",
        "products.form.create_new_product": "Crie Um Novo Produto",
        "products.form.update_subtitle": "Atualize as informações do seu produto",
        "products.form.describe_placeholder": "Descreva seu produto",
        "products.form.update": "Atualizar Produto",
        "products.form.cancel": "Cancelar",
        "products.form.manage_license": "Gerenciar Licenças",
        "products.form.delete_product": "Excluir Produto",
        "products.form.alert_delete": "Tem certeza que deseja excluir este produto? Esta ação não pode ser desfeita.",
        "products.back_to_products": "Voltar aos produtos",
        "products.update_infos": "Atualize as informações do seu produto",

        // Licenses
        "licenses.title": "Licenças",
        "licenses.generate": "Gerar Licença",
        "licenses.generate_new": "Gerar Nova Licença",
        "licenses.create_new": "Criar nova chave customizando o limite de ativações e expirção.",
        "licenses.managing_licenses_for": "Gerenciando licenças para",
        "licenses.key": "Chave",
        "licenses.status": "Status",
        "licenses.activations": "Ativações",
        "licenses.expires": "Expira em",
        "licenses.created": "Criado em",
        "licenses.actions": "Ações",
        "licenses.revoke": "Revogar",
        "licenses.revoke_help": "Você tem certeza que deseja revogar essa licença? Essa ação não poderá ser desfeita.",
        "licenses.view_activations": "Ver Ativações",
        "licenses.status.active": "Ativa",
        "licenses.status.expired": "Expirada",
        "licenses.status.revoked": "Revogada",
        "licenses.no_licenses": "Nenhuma licença encontrada",
        "licenses.create_first": "Gere sua primeira licença para este produto",
        "licenses.form.title": "Gerar Licença",
        "licenses.form.max_activations": "Máximo de Ativações",
        "licenses.form.max_activations_help": "Quantas vezes esta licença pode ser ativada em diferentes dispositivos",
        "licenses.form.expiration_date": "Data de Expiração (opcional)",
        "licenses.form.expiration_date_help": "Deixe em branco se não houver data de validade",
        "licenses.form.generate": "Gerar Licença",
        "licenses.form.cancel": "Cancelar",
        "licenses.form.revoking": "Revogando",
        "licenses.form.revoke_license": "Revogar licença",

        // Activations
        "activations.title": "Ativações",
        "activations.device": "Dispositivo",
        "activations.ip": "IP",
        "activations.os": "Sistema",
        "activations.license": "Licença",
        "activations.activated": "Ativado em",
        "activations.no_activations": "Nenhuma ativação encontrada",
        "activations.stats.total": "Total de Ativações",
        "activations.stats.unique_devices": "Dispositivos Únicos",
        "activations.stats.unique_ips": "IPs Únicos",

        // Common
        "common.loading": "Carregando...",
        "common.error": "Erro",
        "common.success": "Sucesso",
        "common.cancel": "Cancelar",
        "common.save": "Salvar",
        "common.delete": "Excluir",
        "common.edit": "Editar",
        "common.back": "Voltar",
        "common.home": "Início",
        "common.previous_page": "Página Anterior",

        // 404
        "notfound.title": "Página Não Encontrada",
        "notfound.description": "A página que você está procurando não existe ou foi movida.",
        "notfound.go_home": "Voltar ao Início",
        "notfound.go_back": "Voltar",
    },
    "en-US": {
        // Navigation
        "nav.dashboard": "Dashboard",
        "nav.products": "Products",
        "nav.logout": "Logout",
        "nav.login": "Login",
        "nav.signup": "Sign Up",

        // Auth
        "auth.login.title": "Sign in to Keyra",
        "auth.login.subtitle": "Enter your credentials to access the dashboard",
        "auth.login.email": "Email",
        "auth.login.password": "Password",
        "auth.login.button": "Sign In",
        "auth.login.signup": "Don't have an account? Sign up",
        "auth.signup.title": "Create Account",
        "auth.signup.subtitle": "Create your account to start managing your licenses",
        "auth.signup.name": "Name",
        "auth.signup.name_placeholder": "Enter your full name",
        "auth.signup.email": "Email",
        "auth.signup.email_placeholder": "Enter your email",
        "auth.signup.password": "Password",
        "auth.signup.button": "Create Account",
        "auth.signup.login": "Already have an account? Sign in",
        "auth.signup.success": "Account created successfully!",
        "auth.signup.tokens": "Your access tokens:",
        "auth.signup.admin_token": "Admin Token",
        "auth.signup.admin_token_placeholder": "Enter your API token",
        "auth.signup.api_token": "API Token",
        "auth.signup.save_tokens": "Save these tokens in a secure location!",
        "auth.signup.alert": "Store these tokens safely. Use the Admin token to sign in to your dashboard.",

        // Dashboard
        "dashboard.title": "Dashboard",
        "dashboard.welcome": "Welcome to Keyra",
        "dashboard.overview": "Overview of your licenses and activations",
        "dashboard.total_products": "Total Products",
        "dashboard.total_licenses": "Total Licenses",
        "dashboard.products_in_account": "Products in your account",
        "dashboard.generated_licenses": "Generated licenses",
        "dashboard.currently_active": "Currently active",
        "dashboard.this_month": "This month",
        "dashboard.active_licenses": "Active Licenses",
        "dashboard.total_activations": "Total Activations",
        "dashboard.quick_actions": "Quick Actions",
        "dashboard.common_tasks": "Common tasks to get you started",
        "dashboard.generate_license": "Generate License",
        "dashboard.new_product": "New Product",
        "dashboard.view_analytics": "View Analytics",
        "dashboard.generate_license_subtitle": "Create a new license key",
        "dashboard.new_product_subtitle": "Add a new product to manage",
        "dashboard.view_analytics_subtitle": "Check activation statistics",
        "dashboard.view_products": "View Products",
        "dashboard.recent_activity": "Recent Activity",
        "dashboard.recent_activity_subtitle": "Latest license activations across your products",
        "dashboard.recent_activity_helper": "Activations will appear here once users start using your licenses",
        "dashboard.no_recent_activity": "No recent activity",

        // Products
        "products.title": "Products",
        "products.manage_software": "Manage your software products and their licenses",
        "products.new": "New Product",
        "products.name": "Name",
        "products.description": "Description",
        "products.created": "Created",
        "products.actions": "Actions",
        "products.edit": "Edit",
        "products.delete": "Delete",
        "products.deleting": "Deleting...",
        "products.view_licenses": "View Licenses",
        "products.no_products": "No products found",
        "products.product_no_exists": "The product you're looking for doesn't exist.",
        "products.create_first": "Create your first product to get started",
        "products.form.title": "Create Product",
        "products.form.subtitle": "Add a new product to manage licenses for",
        "products.form.update_subtitle": "Update your product information",
        "products.form.edit_title": "Edit Product",
        "products.form.name_placeholder": "Product name",
        "products.form.description_placeholder": "Product description",
        "products.form.describe_placeholder": "Describe your product",
        "products.form.create": "Create Product",
        "products.form.create_new_product": "Create New Product",
        "products.form.update": "Update Product",
        "products.form.cancel": "Cancel",
        "products.form.manage_license": "Manage Licenses",
        "products.form.delete_product": "Delete Product",
        "products.form.alert_delete": "Are you sure you want to delete this product? This action cannot be undone.",
        "products.back_to_products": "Back to Products",
        "products.update_infos": "Update your product information",

        // Licenses
        "licenses.title": "Licenses",
        "licenses.generate": "Generate License",
        "licenses.generate_new": "Generate New License",
        "licenses.create_new": "Create a new license key with custom activation limits and expiration",
        "licenses.managing_licenses_for": "Managing licenses for",
        "licenses.key": "Key",
        "licenses.status": "Status",
        "licenses.activations": "Activations",
        "licenses.expires": "Expires",
        "licenses.created": "Created",
        "licenses.actions": "Actions",
        "licenses.revoke": "Revoke",
        "licenses.revoke_help": "Are you sure you want to revoke this license? This action cannot be undone and will immediately deactivate\nthe license for all users.",
        "licenses.view_activations": "View Activations",
        "licenses.status.active": "Active",
        "licenses.status.expired": "Expired",
        "licenses.status.revoked": "Revoked",
        "licenses.no_licenses": "No licenses found",
        "licenses.create_first": "Generate your first license for this product",
        "licenses.form.title": "Generate License",
        "licenses.form.max_activations": "Max Activations",
        "licenses.form.max_activations_help": "How many times this license can be activated on different devices",
        "licenses.form.expiration_date": "Expiration Date (optional)",
        "licenses.form.expiration_date_help": "Leave empty for no expiration date",
        "licenses.form.generate": "Generate License",
        "licenses.form.cancel": "Cancel",
        "licenses.form.revoking": "Revoking",
        "licenses.form.revoke_license": "Revoke License",

        // Activations
        "activations.title": "Activations",
        "activations.device": "Device",
        "activations.ip": "IP",
        "activations.os": "OS",
        "activations.license": "License",
        "activations.activated": "Activated",
        "activations.no_activations": "No activations found",
        "activations.stats.total": "Total Activations",
        "activations.stats.unique_devices": "Unique Devices",
        "activations.stats.unique_ips": "Unique IPs",

        // Common
        "common.loading": "Loading...",
        "common.error": "Error",
        "common.success": "Success",
        "common.cancel": "Cancel",
        "common.save": "Save",
        "common.delete": "Delete",
        "common.edit": "Edit",
        "common.back": "Back",
        "common.home": "Home",
        "common.previous_page": "Previous Page",

        // 404
        "notfound.title": "Page Not Found",
        "notfound.description": "The page you are looking for does not exist or has been moved.",
        "notfound.go_home": "Go Home",
        "notfound.go_back": "Go Back",
    },
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
    const [language, setLanguage] = useState<Language>("pt-BR")

    useEffect(() => {
        const savedLanguage = localStorage.getItem("keyra_language") as Language
        if (savedLanguage && (savedLanguage === "pt-BR" || savedLanguage === "en-US")) {
            setLanguage(savedLanguage)
        }
    }, [])

    const changeLanguage = (lang: Language) => {
        setLanguage(lang)
        localStorage.setItem("keyra_language", lang)
    }

    const t = (key: string): string => {
        return translations[language][key] || key
    }

    return <I18nContext.Provider value={{ language, setLanguage: changeLanguage, t }}>{children}</I18nContext.Provider>
}

export function useI18n() {
    const context = useContext(I18nContext)
    if (context === undefined) {
        throw new Error("useI18n must be used within an I18nProvider")
    }
    return context
}
