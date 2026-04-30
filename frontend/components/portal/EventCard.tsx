'use client'

import React, { useState } from 'react'
import { Calendar, MapPin, Users, CheckCircle, ChevronRight, Loader2 } from 'lucide-react'
import { formatDate } from '@/lib/utils'
import { toggleRSVPAction } from '@/lib/actions/portal'
import { cn } from '@/lib/utils'
import Link from 'next/link'

interface EventCardProps {
    event: any
}

export default function EventCard({ event }: EventCardProps) {
    const [loading, setLoading] = useState(false)
    const isGoing = event.user_rsvp === 'going'

    const handleRSVP = async (e: React.MouseEvent) => {
        e.preventDefault()
        e.stopPropagation()
        
        setLoading(true)
        const res = await toggleRSVPAction(event.id)
        if (!res.success) {
            alert(res.error || 'Failed to update RSVP')
        }
        setLoading(false)
    }

    return (
        <div className="group bg-white rounded-sm border border-cosmic-accent shadow-sm hover:border-cosmic-brand/20 transition-all overflow-hidden flex flex-col md:flex-row h-full">
            {/* Left Side: Image/Type */}
            <div className="relative w-full md:w-64 h-48 md:h-auto bg-cosmic-light overflow-hidden shrink-0">
                {event.cover_image_url ? (
                    <img 
                        src={event.cover_image_url} 
                        alt={event.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-cosmic-brand/20 to-cosmic-light">
                        <Calendar className="h-12 w-12 text-cosmic-brand opacity-20" />
                    </div>
                )}
                
                <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-sm bg-cosmic-black text-white text-[10px] font-bold uppercase tracking-widest shadow-sm">
                        {event.type}
                    </span>
                </div>
            </div>

            {/* Right Side: Info */}
            <div className="flex-1 p-6 md:p-8 flex flex-col justify-between">
                <div>
                    <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2 text-cosmic-brand">
                            <Calendar className="h-4 w-4" />
                            <span className="text-xs font-bold uppercase tracking-widest">
                                {formatDate(event.event_date)}
                            </span>
                        </div>
                        {isGoing && (
                            <span className="flex items-center gap-1.5 text-[10px] font-bold text-green-600 uppercase tracking-wider bg-green-50 px-2.5 py-1 rounded-sm border border-green-100">
                                <CheckCircle className="h-3 w-3" /> Confirmed
                            </span>
                        )}
                    </div>

                    <Link href={`/portal/events/${event.id}`}>
                        <h3 className="text-xl font-bold text-cosmic-black mb-3 group-hover:text-cosmic-brand transition-colors leading-tight">
                            {event.title}
                        </h3>
                    </Link>

                    <p className="text-cosmic-accent text-sm font-medium line-clamp-2 mb-6 leading-relaxed">
                        {event.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-6 text-cosmic-accent">
                        <div className="flex items-center gap-2">
                            <MapPin className="h-4 w-4 text-cosmic-brand" />
                            <span className="text-xs font-semibold">{event.location || 'Online'}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Users className="h-4 w-4 text-cosmic-brand" />
                            <span className="text-xs font-semibold">
                                {event.max_attendees ? `${event.max_attendees} Capacity` : 'Open Event'}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-4 mt-8 pt-6 border-t border-cosmic-accent">
                    <button
                        onClick={handleRSVP}
                        disabled={loading}
                        className={cn(
                            "flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-sm text-xs font-bold uppercase tracking-widest transition-all",
                            isGoing 
                                ? "bg-white border border-green-600 text-green-600 hover:bg-green-50" 
                                : "bg-cosmic-brand text-white hover:bg-cosmic-dark shadow-sm shadow-[#124E66]/20"
                        )}
                    >
                        {loading ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                        ) : isGoing ? (
                            <>Cancel RSVP</>
                        ) : (
                            <>Confirm Presence</>
                        )}
                    </button>
                    
                    <Link 
                        href={`/portal/events/${event.id}`}
                        className="p-3 rounded-sm bg-cosmic-light border border-cosmic-accent text-cosmic-accent hover:text-cosmic-brand hover:border-cosmic-brand/30 transition-all"
                    >
                        <ChevronRight className="h-5 w-5" />
                    </Link>
                </div>
            </div>
        </div>
    )
}
