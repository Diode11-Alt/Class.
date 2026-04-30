export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            members: {
                Row: {
                    id: string
                    user_id: string
                    full_name: string | null
                    email: string
                    role: 'member' | 'bod' | 'admin' | 'superadmin'
                    status: 'pending' | 'approved' | 'rejected' | 'banned'
                    club_post: string | null
                    avatar_url: string | null
                    bio: string | null
                    points: number
                    student_id: string | null
                    github_url: string | null
                    linkedin_url: string | null
                    program: string | null
                    intake: string | null
                    skills: string[] | null
                    created_at: string
                    deactivation_requested_at: string | null
                    deactivation_reason: string | null
                    is_public_profile: boolean
                    display_order: number
                }
                Insert: {
                    id?: string
                    user_id?: string
                    full_name?: string | null
                    email: string
                    role?: 'member' | 'bod' | 'admin' | 'superadmin'
                    status?: 'pending' | 'approved' | 'rejected' | 'banned'
                    club_post?: string | null
                    avatar_url?: string | null
                    bio?: string | null
                    points?: number
                    student_id?: string | null
                    github_url?: string | null
                    linkedin_url?: string | null
                    program?: string | null
                    intake?: string | null
                    skills?: string[] | null
                    created_at?: string
                    deactivation_requested_at?: string | null
                    deactivation_reason?: string | null
                    is_public_profile?: boolean
                    display_order?: number
                }
                Update: {
                    id?: string
                    user_id?: string
                    full_name?: string | null
                    email?: string
                    role?: 'member' | 'bod' | 'admin' | 'superadmin'
                    status?: 'pending' | 'approved' | 'rejected' | 'banned'
                    club_post?: string | null
                    avatar_url?: string | null
                    bio?: string | null
                    points?: number
                    student_id?: string | null
                    github_url?: string | null
                    linkedin_url?: string | null
                    program?: string | null
                    intake?: string | null
                    skills?: string[] | null
                    created_at?: string
                    deactivation_requested_at?: string | null
                    deactivation_reason?: string | null
                    is_public_profile?: boolean
                    display_order?: number
                }
                Relationships: []
            }
            posts: {
                Row: {
                    id: string
                    author_id: string
                    content: string
                    title: string | null
                    type: string
                    is_pinned: boolean
                    image_url: string | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    author_id: string
                    content: string
                    title?: string | null
                    type?: string
                    is_pinned?: boolean
                    image_url?: string | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    author_id?: string
                    content?: string
                    title?: string | null
                    type?: string
                    is_pinned?: boolean
                    image_url?: string | null
                    created_at?: string
                }
                Relationships: [
                    {
                        foreignKeyName: "posts_author_id_fkey"
                        columns: ["author_id"]
                        isOneToOne: false
                        referencedRelation: "members"
                        referencedColumns: ["id"]
                    }
                ]
            }
            post_reactions: {
                Row: {
                    id: string
                    post_id: string
                    member_id: string
                    created_at: string
                }
                Insert: {
                    id?: string
                    post_id: string
                    member_id: string
                    created_at?: string
                }
                Update: {
                    id?: string
                    post_id?: string
                    member_id?: string
                    created_at?: string
                }
                Relationships: [
                    {
                        foreignKeyName: "post_reactions_post_id_fkey"
                        columns: ["post_id"]
                        isOneToOne: false
                        referencedRelation: "posts"
                        referencedColumns: ["id"]
                    },
                    {
                        foreignKeyName: "post_reactions_member_id_fkey"
                        columns: ["member_id"]
                        isOneToOne: false
                        referencedRelation: "members"
                        referencedColumns: ["id"]
                    }
                ]
            }
            post_comments: {
                Row: {
                    id: string
                    post_id: string
                    author_id: string
                    content: string
                    created_at: string
                }
                Insert: {
                    id?: string
                    post_id: string
                    author_id: string
                    content: string
                    created_at?: string
                }
                Update: {
                    id?: string
                    post_id?: string
                    author_id?: string
                    content?: string
                    created_at?: string
                }
                Relationships: [
                    {
                        foreignKeyName: "post_comments_post_id_fkey"
                        columns: ["post_id"]
                        isOneToOne: false
                        referencedRelation: "posts"
                        referencedColumns: ["id"]
                    },
                    {
                        foreignKeyName: "post_comments_author_id_fkey"
                        columns: ["author_id"]
                        isOneToOne: false
                        referencedRelation: "members"
                        referencedColumns: ["id"]
                    }
                ]
            }
            public_events: {
                Row: {
                    id: string
                    created_by: string
                    title: string
                    slug: string
                    description: string
                    short_desc: string | null
                    event_date: string
                    end_date: string | null
                    location: string | null
                    meeting_link: string | null
                    cover_image_url: string | null
                    type: 'workshop' | 'ctf' | 'hackathon' | 'seminar' | 'meetup' | 'competition' | 'other'
                    max_attendees: number | null
                    is_published: boolean
                    is_registration_required: boolean
                    created_at: string
                }
                Insert: {
                    id?: string
                    created_by: string
                    title: string
                    slug: string
                    description: string
                    short_desc?: string | null
                    event_date: string
                    end_date?: string | null
                    location?: string | null
                    meeting_link?: string | null
                    cover_image_url?: string | null
                    type?: 'workshop' | 'ctf' | 'hackathon' | 'seminar' | 'meetup' | 'competition' | 'other'
                    max_attendees?: number | null
                    is_published?: boolean
                    is_registration_required?: boolean
                    created_at?: string
                }
                Update: {
                    id?: string
                    created_by?: string
                    title?: string
                    slug?: string
                    description?: string
                    short_desc?: string | null
                    event_date?: string
                    end_date?: string | null
                    location?: string | null
                    meeting_link?: string | null
                    cover_image_url?: string | null
                    type?: 'workshop' | 'ctf' | 'hackathon' | 'seminar' | 'meetup' | 'competition' | 'other'
                    max_attendees?: number | null
                    is_published?: boolean
                    is_registration_required?: boolean
                    created_at?: string
                }
                Relationships: []
            }
            event_rsvps: {
                Row: {
                    id: string
                    event_id: string
                    member_id: string
                    status: 'going' | 'maybe' | 'not_going'
                    created_at: string
                }
                Insert: {
                    id?: string
                    event_id: string
                    member_id: string
                    status?: 'going' | 'maybe' | 'not_going'
                    created_at?: string
                }
                Update: {
                    id?: string
                    event_id?: string
                    member_id?: string
                    status?: 'going' | 'maybe' | 'not_going'
                    created_at?: string
                }
                Relationships: []
            }
            notifications: {
                Row: {
                    id: string
                    recipient_id: string
                    content: string
                    link: string | null
                    is_read: boolean
                    type: string
                    created_at: string
                }
                Insert: {
                    id?: string
                    recipient_id: string
                    content: string
                    link?: string | null
                    is_read?: boolean
                    type: string
                    created_at?: string
                }
                Update: {
                    id?: string
                    recipient_id?: string
                    content?: string
                    link?: string | null
                    is_read?: boolean
                    type?: string
                    created_at?: string
                }
                Relationships: []
            }
            academy_phases: {
                Row: {
                    id: string
                    title: string
                    description: string | null
                    order_index: number
                    is_active: boolean
                    created_at: string
                }
                Insert: {
                    id?: string
                    title: string
                    description?: string | null
                    order_index?: number
                    is_active?: boolean
                    created_at?: string
                }
                Update: {
                    id?: string
                    title?: string
                    description?: string | null
                    order_index?: number
                    is_active?: boolean
                    created_at?: string
                }
                Relationships: []
            }
            academy_modules: {
                Row: {
                    id: string
                    phase_id: string
                    title: string
                    description: string | null
                    summary: string | null
                    content: string | null
                    duration: string | null
                    order_index: number
                    points: number
                    video_url: string | null
                    is_active: boolean
                    resources: Json | null
                    questions: Json | null
                    keyPoints: Json | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    phase_id: string
                    title: string
                    description?: string | null
                    summary?: string | null
                    content?: string | null
                    duration?: string | null
                    order_index?: number
                    points?: number
                    video_url?: string | null
                    is_active?: boolean
                    resources?: Json | null
                    questions?: Json | null
                    keyPoints?: Json | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    phase_id?: string
                    title?: string
                    description?: string | null
                    summary?: string | null
                    content?: string | null
                    duration?: string | null
                    order_index?: number
                    points?: number
                    video_url?: string | null
                    is_active?: boolean
                    resources?: Json | null
                    questions?: Json | null
                    keyPoints?: Json | null
                    created_at?: string
                }
                Relationships: [
                    {
                        foreignKeyName: "academy_modules_phase_id_fkey"
                        columns: ["phase_id"]
                        isOneToOne: false
                        referencedRelation: "academy_phases"
                        referencedColumns: ["id"]
                    }
                ]
            }
            module_progress: {
                Row: {
                    id: string
                    member_id: string
                    module_id: string
                    completed_at: string
                }
                Insert: {
                    id?: string
                    member_id: string
                    module_id: string
                    completed_at?: string
                }
                Update: {
                    id?: string
                    member_id?: string
                    module_id?: string
                    completed_at?: string
                }
                Relationships: [
                    {
                        foreignKeyName: "module_progress_member_id_fkey"
                        columns: ["member_id"]
                        isOneToOne: false
                        referencedRelation: "members"
                        referencedColumns: ["id"]
                    },
                    {
                        foreignKeyName: "module_progress_module_id_fkey"
                        columns: ["module_id"]
                        isOneToOne: false
                        referencedRelation: "academy_modules"
                        referencedColumns: ["id"]
                    }
                ]
            }
            ctf_challenges: {
                Row: {
                    id: string
                    title: string
                    description: string
                    flag: string
                    flag_hash: string | null
                    points: number
                    category: string
                    difficulty: string
                    hint: string | null
                    file_url: string | null
                    is_active: boolean
                    created_by: string | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    title: string
                    description: string
                    flag?: string
                    flag_hash?: string | null
                    points?: number
                    category?: string
                    difficulty?: string
                    hint?: string | null
                    file_url?: string | null
                    is_active?: boolean
                    created_by?: string | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    title?: string
                    description?: string
                    flag?: string
                    flag_hash?: string | null
                    points?: number
                    category?: string
                    difficulty?: string
                    hint?: string | null
                    file_url?: string | null
                    is_active?: boolean
                    created_by?: string | null
                    created_at?: string
                }
                Relationships: []
            }
            ctf_solves: {
                Row: {
                    id: string
                    challenge_id: string
                    member_id: string
                    solved_at: string
                }
                Insert: {
                    id?: string
                    challenge_id: string
                    member_id: string
                    solved_at?: string
                }
                Update: {
                    id?: string
                    challenge_id?: string
                    member_id?: string
                    solved_at?: string
                }
                Relationships: []
            }
            documents: {
                Row: {
                    id: string
                    title: string
                    description: string | null
                    file_url: string
                    file_size: number
                    file_type: string | null
                    category: string
                    visibility: string
                    is_public: boolean
                    uploader_id: string
                    deleted_at: string | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    title: string
                    description?: string | null
                    file_url: string
                    file_size?: number
                    file_type?: string | null
                    category?: string
                    visibility?: string
                    is_public?: boolean
                    uploader_id: string
                    deleted_at?: string | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    title?: string
                    description?: string | null
                    file_url?: string
                    file_size?: number
                    file_type?: string | null
                    category?: string
                    visibility?: string
                    is_public?: boolean
                    uploader_id?: string
                    deleted_at?: string | null
                    created_at?: string
                }
                Relationships: []
            }
            messages: {
                Row: {
                    id: string
                    conversation_id: string
                    sender_id: string
                    content: string
                    attachment_url: string | null
                    attachment_type: string | null
                    is_deleted: boolean
                    created_at: string
                }
                Insert: {
                    id?: string
                    conversation_id: string
                    sender_id: string
                    content: string
                    attachment_url?: string | null
                    attachment_type?: string | null
                    is_deleted?: boolean
                    created_at?: string
                }
                Update: {
                    id?: string
                    conversation_id?: string
                    sender_id?: string
                    content?: string
                    attachment_url?: string | null
                    attachment_type?: string | null
                    is_deleted?: boolean
                    created_at?: string
                }
                Relationships: []
            }
            conversations: {
                Row: {
                    id: string
                    updated_at: string
                    created_at: string
                }
                Insert: {
                    id?: string
                    updated_at?: string
                    created_at?: string
                }
                Update: {
                    id?: string
                    updated_at?: string
                    created_at?: string
                }
                Relationships: []
            }
            conversation_participants: {
                Row: {
                    id: string
                    conversation_id: string
                    member_id: string
                    last_read_at: string | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    conversation_id: string
                    member_id: string
                    last_read_at?: string | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    conversation_id?: string
                    member_id?: string
                    last_read_at?: string | null
                    created_at?: string
                }
                Relationships: []
            }
            gallery_images: {
                Row: {
                    id: string
                    uploader_id: string
                    url: string
                    caption: string | null
                    event_id: string | null
                    created_at: string
                }
                Insert: {
                    id?: string
                    uploader_id: string
                    url: string
                    caption?: string | null
                    event_id?: string | null
                    created_at?: string
                }
                Update: {
                    id?: string
                    uploader_id?: string
                    url?: string
                    caption?: string | null
                    event_id?: string | null
                    created_at?: string
                }
                Relationships: []
            }
            contact_messages: {
                Row: {
                    id: string
                    name: string
                    email: string
                    subject: string
                    message: string
                    ip_address: string | null
                    is_read: boolean
                    created_at: string
                }
                Insert: {
                    id?: string
                    name: string
                    email: string
                    subject: string
                    message: string
                    ip_address?: string | null
                    is_read?: boolean
                    created_at?: string
                }
                Update: {
                    id?: string
                    name?: string
                    email?: string
                    subject?: string
                    message?: string
                    ip_address?: string | null
                    is_read?: boolean
                    created_at?: string
                }
                Relationships: []
            }
            site_settings: {
                Row: {
                    key: string
                    value: string
                    updated_by: string | null
                    updated_at: string
                }
                Insert: {
                    key: string
                    value: string
                    updated_by?: string | null
                    updated_at?: string
                }
                Update: {
                    key?: string
                    value?: string
                    updated_by?: string | null
                    updated_at?: string
                }
                Relationships: []
            }
            skill_endorsements: {
                Row: {
                    id: string
                    member_id: string
                    endorsed_by: string
                    skill: string
                    status: string
                    created_at: string
                }
                Insert: {
                    id?: string
                    member_id: string
                    endorsed_by: string
                    skill: string
                    status?: string
                    created_at?: string
                }
                Update: {
                    id?: string
                    member_id?: string
                    endorsed_by?: string
                    skill?: string
                    status?: string
                    created_at?: string
                }
                Relationships: [
                    {
                        foreignKeyName: "skill_endorsements_member_id_fkey"
                        columns: ["member_id"]
                        isOneToOne: false
                        referencedRelation: "members"
                        referencedColumns: ["id"]
                    },
                    {
                        foreignKeyName: "skill_endorsements_endorsed_by_fkey"
                        columns: ["endorsed_by"]
                        isOneToOne: false
                        referencedRelation: "members"
                        referencedColumns: ["id"]
                    }
                ]
            }
            superadmin_sessions: {
                Row: {
                    id: string
                    member_id: string
                    ip_address: string | null
                    user_agent: string | null
                    created_at: string
                    last_seen: string
                }
                Insert: {
                    id?: string
                    member_id: string
                    ip_address?: string | null
                    user_agent?: string | null
                    created_at?: string
                    last_seen?: string
                }
                Update: {
                    id?: string
                    member_id?: string
                    ip_address?: string | null
                    user_agent?: string | null
                    created_at?: string
                    last_seen?: string
                }
                Relationships: [
                    {
                        foreignKeyName: "superadmin_sessions_member_id_fkey"
                        columns: ["member_id"]
                        isOneToOne: false
                        referencedRelation: "members"
                        referencedColumns: ["id"]
                    }
                ]
            }
            audit_logs: {
                Row: {
                    id: string
                    actor_id: string | null
                    action: string
                    target_id: string | null
                    details: Json | null
                    created_at: string
                    ip_address: string | null
                }
                Insert: {
                    id?: string
                    actor_id?: string | null
                    action: string
                    target_id?: string | null
                    details?: Json | null
                    created_at?: string
                    ip_address?: string | null
                }
                Update: {
                    id?: string
                    actor_id?: string | null
                    action?: string
                    target_id?: string | null
                    details?: Json | null
                    created_at?: string
                    ip_address?: string | null
                }
                Relationships: []
            }
        }
        Views: {
            [_ in never]: never
        }
        Functions: {
            [_ in never]: never
        }
        Enums: {
            user_role: 'member' | 'bod' | 'admin' | 'superadmin'
            user_status: 'pending' | 'approved' | 'rejected' | 'banned'
            event_type: 'workshop' | 'ctf' | 'hackathon' | 'seminar' | 'meetup' | 'competition' | 'other'
            rsvp_status: 'going' | 'maybe' | 'not_going'
        }
        CompositeTypes: {
            [_ in never]: never
        }
    }
}
