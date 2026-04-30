// app/portal/login/LoginForm.tsx — IIMS IT Club Email/Password Login
'use client'
import { useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { Shield, ArrowRight, Mail, Lock, AlertTriangle, Loader2, Eye, EyeOff, Globe } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'
import { BRAND } from '@/lib/brand'

export default function LoginForm() {
    const searchParams = useSearchParams()
    const router = useRouter()
    const reason = searchParams.get('reason')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(false)
    const [googleLoading, setGoogleLoading] = useState(false)
    const supabase = createClient()

    const reasonMessages: Record<string, string> = {
        rejected: 'Your membership application was not approved at this time.',
        banned: `Your account has been suspended. Contact ${BRAND.clubEmail} for details.`,
        access_denied: 'Access denied. Please contact a club administrator.',
    }

    async function handleGoogleLogin() {
        setGoogleLoading(true)
        setError(null)
        try {
            const { error } = await supabase.auth.signInWithOAuth({
                provider: 'google',
                options: {
                    redirectTo: `${window.location.origin}/auth/callback`,
                },
            })
            if (error) throw error
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : 'Google login failed.')
            setGoogleLoading(false)
        }
    }

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setError(null)

        const trimmedEmail = email.trim().toLowerCase()
        if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
            setError('Enter a valid email address.')
            return
        }
        if (!password || password.length < 6) {
            setError('Password must be at least 6 characters.')
            return
        }

        setLoading(true)
        try {
            const { error } = await supabase.auth.signInWithPassword({
                email: trimmedEmail,
                password,
            })

            if (error) {
                throw error
            }

            // Redirect to dashboard on success
            router.push('/portal/dashboard')
            router.refresh()
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : 'Login failed. Try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="auth-screen">
            <div className="auth-container animate-fade-up">
                {/* Brand header */}
                <div className="auth-brand">
                    <div className="flex justify-center mb-2">
                        <div className="h-14 w-14 rounded-sm bg-[#002147] flex items-center justify-center shadow-sm">
                            <Shield className="h-7 w-7 text-white" />
                        </div>
                    </div>
                    <h1>{BRAND.clubShort}</h1>
                    <p className="auth-tagline">Member Portal</p>
                </div>

                {/* Reason banner */}
                {reason && reasonMessages[reason] && (
                    <div className="mb-6 p-4 rounded-sm bg-[#FEF3C7] border border-[#F59E0B]/30 flex items-start gap-3 shadow-sm text-left">
                        <AlertTriangle className="h-5 w-5 text-[#F59E0B] flex-shrink-0 mt-0.5" />
                        <p className="text-[#F59E0B] text-sm font-medium">{reasonMessages[reason]}</p>
                    </div>
                )}

                {/* Main card */}
                <div className="auth-form">
                    <h2>Sign In</h2>

                    {error && (
                        <div className="auth-error animate-slide-in mb-4 bg-red-50 p-2 rounded text-red-600 border border-red-200">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit}>
                        {/* Email field */}
                        <div className="form-group">
                            <label htmlFor="email">Email Address</label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                placeholder="you@iimscollege.edu.np"
                                required
                                autoComplete="email"
                                autoFocus
                            />
                        </div>

                        {/* Password field */}
                        <div className="form-group">
                            <label htmlFor="password">Password</label>
                            <div className="relative">
                                <input
                                    id="password"
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    required
                                    autoComplete="current-password"
                                    minLength={6}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500 hover:text-gray-700 transition-colors"
                                    tabIndex={-1}
                                >
                                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="h-5 w-5 animate-spin" />
                                    Signing In...
                                </>
                            ) : (
                                <>
                                    Sign In
                                    <ArrowRight className="h-4 w-4" />
                                </>
                            )}
                        </button>
                    </form>

                    <button
                        onClick={handleGoogleLogin}
                        disabled={googleLoading || loading}
                        className="btn-google"
                    >
                        {googleLoading ? (
                            <Loader2 className="h-5 w-5 animate-spin" />
                        ) : (
                            <svg viewBox="0 0 24 24">
                                <path
                                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                    fill="#4285F4"
                                />
                                <path
                                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                    fill="#34A853"
                                />
                                <path
                                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.27.81-.57z"
                                    fill="#FBBC05"
                                />
                                <path
                                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                    fill="#EA4335"
                                />
                                <path d="M1 1h22v22H1z" fill="none" />
                            </svg>
                        )}
                        Google
                    </button>

                    <div className="auth-switch">
                        <p>
                            Don&apos;t have an account?{' '}
                            <Link href="/portal/register">
                                Register here
                            </Link>
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-8 text-center space-y-2">
                    <p className="text-gray-500 text-sm font-medium">
                        Official cybersecurity club of{' '}
                        <a
                            href="https://iimscollege.edu.np/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#002147] hover:underline font-semibold"
                        >
                            IIMS College
                        </a>
                    </p>
                </div>
            </div>
        </div>
    )
}
