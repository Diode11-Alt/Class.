'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
    LayoutDashboard,
    Globe,
    Calendar,
    Users,
    MessageSquare,
    Terminal,
    Settings,
    LogOut,
    Menu,
    X,
    ShieldCheck,
    GraduationCap
} from 'lucide-react'
import Avatar from '@/components/ui/Avatar'
import Image from 'next/image'

export default function Sidebar({ member, unreadNotifications = 0, unreadMessages = 0 }: any) {
    const pathname = usePathname()
    const [isMobileOpen, setIsMobileOpen] = useState(false)

    const isHighPerms = ['admin', 'superadmin', 'bod'].includes(member?.role)

    const navItems = [
        { name: 'Dashboard', href: '/portal/dashboard', icon: LayoutDashboard },
        { name: 'Academy', href: '/portal/academy', icon: GraduationCap },
        { name: 'Feed', href: '/portal/feed', icon: Globe },
        { name: 'Events', href: '/portal/events', icon: Calendar },
        { name: 'CTF Arena', href: '/portal/ctf', icon: Terminal },
        { name: 'Members', href: '/portal/members', icon: Users },
        { name: 'Messages', href: '/portal/messages', icon: MessageSquare, badge: unreadMessages },
    ]

    const adminItems = [
        { name: 'Admin Console', href: '/portal/admin', icon: ShieldCheck },
        { name: 'Settings', href: '/portal/settings', icon: Settings },
    ]

    const SidebarContent = () => (
        <div className="flex flex-col h-full overflow-y-auto hide-scrollbar">
            {/* Logo Area */}
            <div className="p-6 sticky top-0 bg-background z-10 flex items-center gap-3">
                <Image src="/logo.svg" alt="CyberForge Logo" width={32} height={32} className="rounded-sm" />
                <span className="text-xl font-bold text-foreground tracking-wider uppercase font-mono">CyberForge</span>
            </div>

            {/* Navigation */}
            <div className="flex-1 px-4 py-6 space-y-8">
                <div>
                    <h3 className="px-3 text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] mb-4">Portal</h3>
                    <nav className="space-y-1">
                        {navItems.map((item) => {
                            const isActive = pathname?.startsWith(item.href)
                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    onClick={() => setIsMobileOpen(false)}
                                    className={`
                                        flex items-center justify-between px-3 py-2.5 rounded-sm transition-all duration-200 group
                                        ${isActive
                                            ? 'bg-accent/10 text-accent'
                                            : 'text-muted-foreground hover:bg-white/5 hover:text-foreground'
                                        }
                                    `}
                                >
                                    <div className="flex items-center gap-3">
                                        <item.icon className={`h-4 w-4 ${isActive ? 'text-accent' : 'group-hover:text-foreground'}`} />
                                        <span className="text-sm font-medium">{item.name}</span>
                                    </div>
                                    {item.badge > 0 && (
                                        <span className="px-2 py-0.5 text-[10px] font-bold bg-accent text-background rounded-full">
                                            {item.badge}
                                        </span>
                                    )}
                                </Link>
                            )
                        })}
                    </nav>
                </div>

                {isHighPerms && (
                    <div>
                        <h3 className="px-3 text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                            <ShieldCheck className="h-3 w-3" /> Management
                        </h3>
                        <nav className="space-y-1">
                            {adminItems.map((item) => {
                                const isActive = pathname?.startsWith(item.href)
                                return (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        onClick={() => setIsMobileOpen(false)}
                                        className={`
                                            flex items-center gap-3 px-3 py-2.5 rounded-sm transition-all duration-200 group
                                            ${isActive
                                                ? 'bg-warning/10 text-warning'
                                                : 'text-muted-foreground hover:bg-white/5 hover:text-foreground'
                                            }
                                        `}
                                    >
                                        <item.icon className={`h-4 w-4 ${isActive ? 'text-warning' : 'group-hover:text-foreground'}`} />
                                        <span className="text-sm font-medium">{item.name}</span>
                                    </Link>
                                )
                            })}
                        </nav>
                    </div>
                )}
            </div>

            {/* User Profile */}
            <div className="p-4 mt-auto">
                <div className="bg-card border border-border rounded-sm p-4">
                    <div className="flex items-center gap-3 mb-4">
                        <Avatar src={member?.avatar_url} name={member?.full_name || 'User'} size="md" />
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-foreground truncate">{member?.full_name?.split(' ')[0]}</p>
                            <p className="text-[10px] font-medium text-accent uppercase tracking-wider truncate">
                                {member?.club_post || 'Member'}
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={async () => {
                            const { createClient } = await import('@/lib/supabase/client')
                            const supabase = createClient()
                            await supabase.auth.signOut()
                            window.location.href = '/'
                        }}
                        className="w-full flex items-center justify-center gap-2 px-3 py-2 bg-background hover:bg-destructive/10 text-muted-foreground hover:text-destructive text-xs font-bold uppercase tracking-wider rounded-sm transition-colors border border-border hover:border-destructive/30"
                    >
                        <LogOut className="h-3 w-3" />
                        Sign Out
                    </button>
                </div>
            </div>
        </div>
    )

    return (
        <>
            {/* Desktop Sidebar */}
            <aside className="hidden md:flex flex-col w-64 fixed inset-y-0 left-0 bg-background border-r border-border z-50">
                <SidebarContent />
            </aside>

            {/* Mobile Sidebar Overlay */}
            {isMobileOpen && (
                <div className="md:hidden fixed inset-0 z-50 flex">
                    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setIsMobileOpen(false)} />
                    <aside className="relative flex-1 flex flex-col max-w-xs w-full bg-background border-r border-border shadow-2xl transition-transform transform translate-x-0">
                        <button
                            onClick={() => setIsMobileOpen(false)}
                            className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-foreground bg-card rounded-full border border-border"
                        >
                            <X className="h-5 w-5" />
                        </button>
                        <SidebarContent />
                    </aside>
                </div>
            )}
        </>
    )
}
