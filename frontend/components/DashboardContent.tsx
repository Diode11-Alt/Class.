'use client'

import React from 'react'
import Link from 'next/link'
import { CheckCircle, PlayCircle, Lock, Trophy, Zap, ArrowRight, BookOpen } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Module {
    id: string
    title: string
    description: string | null
    points: number
    order_index: number
}

interface Phase {
    id: string
    title: string
    description: string | null
    modules: Module[]
    order_index: number
}

interface DashboardContentProps {
    curriculum: Phase[]
    progress: any[] // Array of { module_id: string }
}

export default function DashboardContent({ curriculum, progress }: DashboardContentProps) {
    const completedModuleIds = new Set(progress.map(p => p.module_id))
    
    const totalModules = curriculum.reduce((acc, phase) => acc + (phase.modules?.length || 0), 0)
    const completedModulesCount = progress.length
    const progressPercent = totalModules > 0 ? Math.round((completedModulesCount / totalModules) * 100) : 0
    const totalPoints = progress.length * 10 // Assuming 10 pts per module for now

    return (
        <div className="space-y-10">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard 
                    icon={<BookOpen className="h-5 w-5" />} 
                    label="Curriculum Progress" 
                    value={`${completedModulesCount} / ${totalModules}`} 
                    subValue={`${progressPercent}% Completed`}
                    color="brand"
                />
                <StatCard 
                    icon={<Zap className="h-5 w-5" />} 
                    label="Current Standing" 
                    value="Rank #12" 
                    subValue="Top 5% of Students"
                    color="accent"
                />
                <StatCard 
                    icon={<Trophy className="h-5 w-5" />} 
                    label="Academy Points" 
                    value={totalPoints.toString()} 
                    subValue="Keep going!"
                    color="gold"
                />
            </div>

            {/* Phases Grid */}
            <div className="space-y-12">
                {curriculum.map((phase, idx) => {
                    const phaseModules = phase.modules || []
                    const phaseCompletedCount = phaseModules.filter(m => completedModuleIds.has(m.id)).length
                    const phasePercent = phaseModules.length > 0 ? Math.round((phaseCompletedCount / phaseModules.length) * 100) : 0
                    
                    return (
                        <div key={phase.id} className="space-y-6">
                            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                                <div className="space-y-1">
                                    <span className="text-[10px] font-bold text-accent uppercase tracking-[0.2em]">Phase 0{idx + 1}</span>
                                    <h2 className="text-2xl font-bold text-primary">{phase.title}</h2>
                                    <p className="text-muted-foreground text-sm font-medium max-w-xl">{phase.description}</p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="text-xs font-bold text-accent">{phasePercent}%</span>
                                    <div className="w-32 h-1.5 bg-border rounded-full overflow-hidden shadow-inner">
                                        <div 
                                            className="h-full bg-accent transition-all duration-1000" 
                                            style={{ width: `${phasePercent}%` }} 
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {phaseModules.map((module) => {
                                    const isCompleted = completedModuleIds.has(module.id)
                                    
                                    return (
                                        <Link 
                                            key={module.id} 
                                            href={`/portal/academy/module/${module.id}`}
                                            className={cn(
                                                "group p-5 rounded-sm border transition-all flex items-center gap-4",
                                                isCompleted 
                                                    ? "bg-card border-accent hover:border-accent shadow-[0_0_10px_rgba(0,255,136,0.1)]" 
                                                    : "bg-card border-border hover:border-accent/50 hover:shadow-sm"
                                            )}
                                        >
                                            <div className={cn(
                                                "h-12 w-12 rounded-sm flex items-center justify-center shrink-0 transition-colors",
                                                isCompleted ? "bg-accent/10 text-accent" : "bg-muted/10 text-muted-foreground group-hover:text-accent"
                                            )}>
                                                {isCompleted ? <CheckCircle className="h-6 w-6" /> : <PlayCircle className="h-6 w-6" />}
                                            </div>
                                            
                                            <div className="flex-1 min-w-0">
                                                <h4 className="font-bold text-sm text-foreground truncate group-hover:text-accent transition-colors">
                                                    {module.title}
                                                </h4>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <span className="text-[10px] font-bold text-accent uppercase tracking-widest">
                                                        {module.points || 10} Points
                                                    </span>
                                                </div>
                                            </div>

                                            <ArrowRight className="h-4 w-4 text-accent opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                                        </Link>
                                    )
                                })}
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

function StatCard({ icon, label, value, subValue, color }: { icon: any, label: string, value: string, subValue: string, color: string }) {
    const colorMap: any = {
        brand: "text-primary bg-primary/5 border-primary/20",
        accent: "text-accent bg-accent/5 border-accent/20 shadow-[0_0_15px_rgba(0,255,136,0.1)]",
        gold: "text-[#F57F17] bg-[#F57F17]/5 border-[#F57F17]/20"
    }

    return (
        <div className="bg-card p-6 rounded-sm border border-border shadow-sm hover:border-accent/30 transition-colors">
            <div className={cn("inline-flex p-2.5 rounded-sm mb-4 border", colorMap[color] || colorMap.brand)}>
                {icon}
            </div>
            <div>
                <span className="block text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">{label}</span>
                <span className="block text-2xl font-bold text-foreground">{value}</span>
                <span className="block text-[10px] font-bold text-accent mt-1 opacity-80">{subValue}</span>
            </div>
        </div>
    )
}
