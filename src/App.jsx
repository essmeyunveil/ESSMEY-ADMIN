import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider, useAuth } from "./utils/AuthContext";
import Admin from "./pages/Admin";
import { Toaster } from "react-hot-toast";

function AdminLogin() {
  const { login, isAuthenticated } = useAuth();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const handleSubmit = async (event) => {
    event.preventDefault(); setError(""); setLoading(true);
    try { await login(email, password); } catch (err) { setError("We could not sign you in. Check your email and password."); } finally { setLoading(false); }
  };
  if (isAuthenticated) return <Navigate to="/admin" replace />;
  return <main className="min-h-screen bg-[#f7f4ee] grid place-items-center p-5"><form onSubmit={handleSubmit} className="w-full max-w-md rounded-2xl border border-stone-200 bg-white p-8 shadow-[0_18px_60px_rgba(43,29,18,.12)]"><p className="text-xs font-semibold tracking-[.24em] uppercase text-amber-700">Essmey</p><h1 className="mt-3 font-serif text-3xl text-stone-900">Admin sign in</h1><p className="mt-2 text-sm text-stone-500">Manage your fragrance catalogue securely.</p>{error && <p className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}<label className="mt-6 block text-sm font-medium">Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="mt-2 w-full rounded-lg border border-stone-200 p-3 outline-none focus:border-amber-700" /></label><label className="mt-4 block text-sm font-medium">Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="mt-2 w-full rounded-lg border border-stone-200 p-3 outline-none focus:border-amber-700" /></label><button disabled={loading} className="mt-6 w-full rounded-lg bg-[#2b1d12] px-5 py-3 font-medium text-white hover:bg-[#55351f] disabled:opacity-60">{loading ? "Signing in…" : "Sign in to studio"}</button></form></main>;
}

function ProtectedAdmin() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Admin /> : <Navigate to="/login" replace />;
}

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/admin" replace />} />
            <Route path="/login" element={<AdminLogin />} />
            <Route path="/admin/*" element={<ProtectedAdmin />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </BrowserRouter>
        <Toaster position="top-right" />
      </AuthProvider>
    </QueryClientProvider>
  );
}
