import AuthGuard from "@/components/authGuard";

export default function ProtectedLayout({children}) {
    return (
        <AuthGuard>
            {children}
        </AuthGuard>
    )
}