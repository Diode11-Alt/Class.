'use client'

import React from 'react'
import Sidebar from '@/components/portal/Sidebar'
import PortalNavbar from '@/components/portal/PortalNavbar'

interface AppShellProps {
    children: React.ReactNode
    member: any
    unreadNotifications?: number
}

export default function AppShell({ children, member, unreadNotifications = 0 }: AppShellProps) {
    return (
        <div className="flex min-h-screen bg-cosmic-light">
            {/* Desktop Sidebar */}
            <Sidebar
                member={member}
                unreadNotifications={unreadNotifications}
                unreadMessages={0}
            />

            <div className="flex-1 flex flex-col md:ml-64 min-h-screen relative overflow-hidden">
                {/* Mobile Navbar */}
                <PortalNavbar member={member} unreadMessages={0} />

                {/* Main Content Area */}
                <main className="flex-1 p-6 pb-24 md:p-10 relative z-10 transition-all duration-300">
                    <div className="max-w-6xl mx-auto mt-2 md:mt-0">
                        {children}
                    </div>
                </main>
            </div>

            {/* Background design elements */}
            <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-cosmic-brand/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none -z-10 transform-gpu" />
            <div className="fixed bottom-0 left-64 w-[500px] h-[500px] bg-cosmic-black/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none -z-10 transform-gpu" />
        </div>
    )
}
