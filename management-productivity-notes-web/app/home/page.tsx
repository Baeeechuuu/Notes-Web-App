'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { FileText, Plus, MessageSquare, Search, Calendar, TrendingUp, BookOpen, CalendarDays } from 'lucide-react'

// Mock data for dashboard
const recentNotes = [
    {
        id: 1,
        title: "Project Planning Notes",
        content: "Key ideas for Q1 project roadmap and feature prioritization...",
        tags: ["work", "planning"],
        updatedAt: "2 hours ago"
    },
    {
        id: 2,
        title: "Learning React Hooks",
        content: "Important concepts about useState, useEffect, and custom hooks...",
        tags: ["learning", "react"],
        updatedAt: "1 day ago"
    },
    {
        id: 3,
        title: "Meeting Notes - Team Sync",
        content: "Discussion points and action items from today's team meeting...",
        tags: ["meetings", "team"],
        updatedAt: "3 days ago"
    }
]

const stats = [
    { label: "Total Notes", value: "24", icon: FileText, color: "text-blue-500" },
    { label: "This Week", value: "8", icon: Calendar, color: "text-green-500" },
    { label: "AI Chats", value: "12", icon: MessageSquare, color: "text-purple-500" },
    { label: "Tags Used", value: "15", icon: TrendingUp, color: "text-orange-500" }
]

function Home() {
    const router = useRouter()

    const handleNoteClick = (noteId: number) => {
        router.push(`/notes/${noteId}`)
    }

    return (
        <div className='min-h-screen bg-background'>
            <div className='p-6 space-y-8'>
                {/* Header */}
                <div className='flex justify-between items-center'>
                    <div>
                        <h1 className='text-3xl font-bold'>Welcome back!</h1>
                        <p className='text-muted-foreground mt-1'>
                            Here's what's happening with your notes today.
                        </p>
                    </div>
                    <div className='flex gap-3'>
                        <Button 
                            variant="outline" 
                            onClick={() => router.push('/chat')}
                        >
                            <MessageSquare className='w-4 h-4 mr-2' />
                            Ask AI
                        </Button>
                        <Button 
                            className='bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700'
                            onClick={() => router.push('/notes')}
                        >
                            <Plus className='w-4 h-4 mr-2' />
                            New Note
                        </Button>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6'>
                    {stats.map((stat, index) => (
                        <Card key={index}>
                            <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-2'>
                                <CardTitle className='text-sm font-medium text-muted-foreground'>
                                    {stat.label}
                                </CardTitle>
                                <stat.icon className={`h-4 w-4 ${stat.color}`} />
                            </CardHeader>
                            <CardContent>
                                <div className='text-2xl font-bold'>{stat.value}</div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Main Content */}
                <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
                    {/* Recent Notes */}
                    <div className='lg:col-span-2'>
                        <Card>
                            <CardHeader className='flex flex-row items-center justify-between'>
                                <div>
                                    <CardTitle>Recent Notes</CardTitle>
                                    <CardDescription>
                                        Your latest notes and updates
                                    </CardDescription>
                                </div>
                                <Button 
                                    variant="ghost" 
                                    size="sm"
                                    onClick={() => router.push('/notes')}
                                >
                                    View All
                                </Button>
                            </CardHeader>
                            <CardContent className='space-y-4'>
                                {recentNotes.map((note) => (
                                    <div 
                                        key={note.id}
                                        className='p-4 border rounded-lg hover:bg-muted/50 cursor-pointer transition-colors'
                                        onClick={() => handleNoteClick(note.id)}
                                    >
                                        <div className='flex items-start justify-between mb-2'>
                                            <h3 className='font-medium line-clamp-1'>{note.title}</h3>
                                            <span className='text-xs text-muted-foreground'>
                                                {note.updatedAt}
                                            </span>
                                        </div>
                                        <p className='text-sm text-muted-foreground line-clamp-2 mb-3'>
                                            {note.content}
                                        </p>
                                        <div className='flex gap-2'>
                                            {note.tags.map((tag) => (
                                                <Badge key={tag} variant="secondary" className='text-xs'>
                                                    {tag}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>
                    </div>

                    {/* Quick Actions */}
                    <div className='space-y-6'>
                        <Card>
                            <CardHeader>
                                <CardTitle>Quick Actions</CardTitle>
                                <CardDescription>
                                    Common tasks and shortcuts
                                </CardDescription>
                            </CardHeader>
                            <CardContent className='space-y-3'>
                                <Button 
                                    variant="outline" 
                                    className='w-full justify-start'
                                    onClick={() => router.push('/notes')}
                                >
                                    <FileText className='w-4 h-4 mr-2' />
                                    Create New Note
                                </Button>
                                <Button 
                                    variant="outline" 
                                    className='w-full justify-start'
                                    onClick={() => router.push('/chat')}
                                >
                                    <MessageSquare className='w-4 h-4 mr-2' />
                                    Chat with AI
                                </Button>
                                <Button 
                                    variant="outline" 
                                    className='w-full justify-start'
                                    onClick={() => router.push('/calendar')}
                                >
                                    <CalendarDays className='w-4 h-4 mr-2' />
                                    View Calendar
                                </Button>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <CardTitle>AI Insights</CardTitle>
                                <CardDescription>
                                    Smart suggestions for your notes
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className='space-y-3'>
                                    <div className='p-3 bg-muted/50 rounded-lg'>
                                        <div className='flex items-center gap-2 mb-1'>
                                            <BookOpen className='w-4 h-4 text-blue-500' />
                                            <span className='text-sm font-medium'>Suggestion</span>
                                        </div>
                                        <p className='text-xs text-muted-foreground'>
                                            You have several learning notes. Consider organizing them into a dedicated learning journal.
                                        </p>
                                    </div>
                                    <div className='p-3 bg-muted/50 rounded-lg'>
                                        <div className='flex items-center gap-2 mb-1'>
                                            <TrendingUp className='w-4 h-4 text-green-500' />
                                            <span className='text-sm font-medium'>Trend</span>
                                        </div>
                                        <p className='text-xs text-muted-foreground'>
                                            Your note-taking activity increased by 40% this week!
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home
