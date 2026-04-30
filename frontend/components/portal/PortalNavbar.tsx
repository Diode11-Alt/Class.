'use client'

import { Bell, Menu, Search } from 'lucide-react'
import Link from 'next/link'
import Avatar from '@/components/ui/Avatar'
import { useState } from 'react'

export default function PortalNavbar({ member, unreadMessages = 0 }: any) {
    const [isSearchOpen, setIsSearchOpen] = useState(false)

    return (
        <header className="sticky top-0 z-40 bg-cosmic-light/80 backdrop-blur-xl border-b border-cosmic-accent/50 px-4 md:px-10 h-16 flex items-center justify-between shadow-sm">
            {/* Mobile Menu Button (Sidebar trigger handled externally or via context in a full app, but for now we just show the icon) */}
            <div className="flex items-center md:hidden gap-4">
                <button className="p-2 -ml-2 text-cosmic-dark hover:text-cosmic-brand transition-colors rounded-sm hover:bg-cosmic-accent/20">
                    <Menu className="h-5 w-5" />
                </button>
                <span className="font-mono font-bold text-cosmic-dark tracking-widest uppercase text-sm">
                    CyberForge
                </span>
            </div>

            {/* Desktop Search / Quick Actions */}
            <div className="hidden md:flex flex-1 items-center gap-6">
                <div className="relative max-w-md w-full">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-4 w-4 text-cosmic-accent" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search members, events, or posts (Cmd+K)"
                        className="block w-full pl-10 pr-3 py-2 border border-cosmic-accent bg-white rounded-sm text-sm placeholder-cosmic-accent focus:outline-none focus:border-cosmic-brand focus:ring-1 focus:ring-cosmic-brand transition-all shadow-sm"
                    />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                        <span className="text-[10px] font-mono text-cosmic-accent border border-cosmic-accent/50 rounded px-1.5 py-0.5 bg-cosmic-light">⌘K</span>
                    </div>
                </div>
            </div>

            {/* Right side icons */}
            <div className="flex items-center gap-3 md:gap-5">
                {/* Mobile Search Toggle */}
                <button 
                    className="md:hidden p-2 text-cosmic-dark hover:text-cosmic-brand transition-colors rounded-sm hover:bg-cosmic-accent/20"
                    onClick={() => setIsSearchOpen(!isSearchOpen)}
                >
                    <Search className="h-5 w-5" />
                </button>

                {/* Notifications */}
                <Link href="/portal/notifications" className="relative p-2 text-cosmic-dark hover:text-cosmic-brand transition-colors rounded-sm hover:bg-cosmic-accent/20">
                    <Bell className="h-5 w-5" />
                    {/* Add a red dot if there are notifications. We'll hardcode a dot for aesthetics for now. */}
                    <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 border border-white" />
                </Link>

                <div className="h-6 w-px bg-cosmic-accent hidden md:block" />

                {/* Profile Dropdown Trigger */}
                <Link href={`/portal/members/${member?.id}`} className="flex items-center gap-3 pl-1 md:pl-2 group">
                    <div className="hidden md:block text-right">
                        <p className="text-sm font-bold text-cosmic-dark group-hover:text-cosmic-brand transition-colors">
                            {member?.full_name?.split(' ')[0] || 'User'}
                        </p>
                        <p className="text-[10px] font-bold text-cosmic-accent uppercase tracking-wider">
                            {member?.points || 0} PTS
                        </p>
                    </div>
                    <div className="relative">
                        <Avatar src={member?.avatar_url} name={member?.full_name || 'U'} size="sm" className="ring-2 ring-transparent group-hover:ring-cosmic-brand/30 transition-all" />
                        <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-green-500 border-2 border-white" />
                    </div>
                </Link>
            </div>
            
            {/* Mobile Search Overlay */}
            {isSearchOpen && (
                <div className="absolute inset-x-0 top-full bg-white border-b border-cosmic-accent p-4 md:hidden shadow-lg animate-fade-down">
                    <div className="relative w-full">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-4 w-4 text-cosmic-accent" />
                        </div>
                        <input
                            type="text"
                            autoFocus
                            placeholder="Search..."
                            className="block w-full pl-10 pr-3 py-2 border border-cosmic-accent bg-white rounded-sm text-sm placeholder-cosmic-accent focus:outline-none focus:border-cosmic-brand"
                        />
                    </div>
                </div>
            )}
        </header>
    )
}
