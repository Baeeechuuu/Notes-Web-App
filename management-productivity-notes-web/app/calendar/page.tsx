'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Calendar, ChevronLeft, ChevronRight, Plus, Clock, AlertCircle, Loader2, StickyNote, CheckSquare, FileText, Users, Camera } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React, { useState, useEffect } from 'react'

interface Note {
    id: number | string
    title: string
    content: string | null
    priority: string
    status: string
    deadline: string | null
    tags: string[] | null
    category: string
    isPinned: boolean
    imageUrl: string | null
    imageCaption: string | null
    createdAt: string
    updatedAt: string
}

const priorityColors = {
    low: 'bg-green-100 text-green-800 border-green-300',
    medium: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    high: 'bg-red-100 text-red-800 border-red-300'
}

const statusColors = {
    todo: 'bg-gray-100 text-gray-800 border-gray-300',
    in_progress: 'bg-blue-100 text-blue-800 border-blue-300',
    completed: 'bg-green-100 text-green-800 border-green-300'
}

const categoryIcons = {
    quick: StickyNote,
    checklist: CheckSquare,
    project: FileText,
    meeting: Users,
    photo: Camera
}

function CalendarPage() {
    const router = useRouter()
    const [currentDate, setCurrentDate] = useState(new Date())
    const [notesWithDeadlines, setNotesWithDeadlines] = useState<Note[]>([])
    const [loading, setLoading] = useState(true)

    // Simple calendar logic
    const today = new Date()
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()
    
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()

    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ]

    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

    // Fetch notes with deadlines
    const fetchNotesWithDeadlines = async () => {
        try {
            setLoading(true)
            const response = await fetch('/api/notes/deadlines')
            if (response.ok) {
                const data = await response.json()
                if (data.success && data.notes) {
                    setNotesWithDeadlines(data.notes)
                } else {
                    setNotesWithDeadlines([])
                }
            } else {
                console.error('Failed to fetch notes with deadlines')
                setNotesWithDeadlines([])
            }
        } catch (error) {
            console.error('Error fetching notes with deadlines:', error)
            setNotesWithDeadlines([])
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchNotesWithDeadlines()
    }, [])

    const navigateMonth = (direction: 'prev' | 'next') => {
        setCurrentDate(prev => {
            const newDate = new Date(prev)
            if (direction === 'prev') {
                newDate.setMonth(prev.getMonth() - 1)
            } else {
                newDate.setMonth(prev.getMonth() + 1)
            }
            return newDate
        })
    }

    const getNotesForDate = (date: number) => {
        const targetDate = new Date(year, month, date)
        return notesWithDeadlines.filter(note => {
            if (!note.deadline) return false
            const noteDate = new Date(note.deadline)
            return noteDate.toDateString() === targetDate.toDateString()
        })
    }

    const isToday = (date: number) => {
        const targetDate = new Date(year, month, date)
        return targetDate.toDateString() === today.toDateString()
    }

    const isPastDue = (deadline: string) => {
        return new Date(deadline) < today
    }

    const formatTime = (deadline: string) => {
        const date = new Date(deadline)
        return date.toLocaleTimeString('en-US', { 
            hour: '2-digit', 
            minute: '2-digit',
            hour12: true 
        })
    }

    const formatDeadline = (deadline: string) => {
        const date = new Date(deadline)
        return date.toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    // Create calendar grid
    const calendarDays = []
    
    // Empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
        calendarDays.push(null)
    }
    
    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        calendarDays.push(day)
    }

    // Get upcoming deadlines (next 7 days)
    const upcomingDeadlines = notesWithDeadlines
        .filter(note => {
            if (!note.deadline) return false
            const noteDate = new Date(note.deadline)
            const weekFromNow = new Date()
            weekFromNow.setDate(today.getDate() + 7)
            return noteDate >= today && noteDate <= weekFromNow
        })
        .sort((a, b) => new Date(a.deadline!).getTime() - new Date(b.deadline!).getTime())

    if (loading) {
        return (
            <div className='container mx-auto px-6 2xl:max-w-[1400px] py-8'>
                <div className='flex items-center justify-center py-12'>
                    <Loader2 className='w-8 h-8 animate-spin mr-2' />
                    <span>Loading calendar...</span>
                </div>
            </div>
        )
    }

    return (
        <div className='container mx-auto px-6 2xl:max-w-[1400px] py-8'>
            {/* Header */}
            <div className='flex justify-between items-center mb-8'>
                <div>
                    <h1 className='text-3xl font-bold mb-2'>Calendar</h1>
                    <p className='text-muted-foreground'>
                        Track your note deadlines and manage your schedule
                    </p>
                </div>
                <Button 
                    className='bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700'
                    onClick={() => router.push('/notes/create')}
                >
                    <Plus className='w-4 h-4 mr-2' />
                    New Note
                </Button>
            </div>

            <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
                {/* Calendar */}
                <div className='lg:col-span-2'>
                    <Card>
                        <CardHeader>
                            <div className='flex items-center justify-between'>
                                <CardTitle className='flex items-center gap-2'>
                                    <Calendar className='w-5 h-5' />
                                    {monthNames[month]} {year}
                                </CardTitle>
                                <div className='flex gap-2'>
                                    <Button 
                                        variant="outline" 
                                        size="sm"
                                        onClick={() => navigateMonth('prev')}
                                    >
                                        <ChevronLeft className='w-4 h-4' />
                                    </Button>
                                    <Button 
                                        variant="outline" 
                                        size="sm"
                                        onClick={() => setCurrentDate(new Date())}
                                    >
                                        Today
                                    </Button>
                                    <Button 
                                        variant="outline" 
                                        size="sm"
                                        onClick={() => navigateMonth('next')}
                                    >
                                        <ChevronRight className='w-4 h-4' />
                                    </Button>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            {/* Day headers */}
                            <div className='grid grid-cols-7 gap-1 mb-4'>
                                {dayNames.map(day => (
                                    <div key={day} className='p-2 text-center text-sm font-medium text-muted-foreground'>
                                        {day}
                                    </div>
                                ))}
                            </div>
                            
                            {/* Calendar grid */}
                            <div className='grid grid-cols-7 gap-1'>
                                {calendarDays.map((day, index) => {
                                    if (day === null) {
                                        return <div key={index} className='p-2 h-24'></div>
                                    }
                                    
                                    const notesForDay = getNotesForDate(day)
                                    const isTodayDate = isToday(day)
                                    
                                    return (
                                        <div 
                                            key={day} 
                                            className={`p-2 h-24 border rounded-lg transition-colors hover:bg-muted/50 ${
                                                isTodayDate ? 'bg-blue-50 border-blue-300' : 'border-border'
                                            }`}
                                        >
                                            <div className={`text-sm font-medium mb-1 ${
                                                isTodayDate ? 'text-blue-600' : 'text-foreground'
                                            }`}>
                                                {day}
                                            </div>
                                            <div className='space-y-1'>
                                                {notesForDay.slice(0, 2).map(note => {
                                                    const CategoryIcon = categoryIcons[note.category as keyof typeof categoryIcons] || FileText
                                                    return (
                                                        <div 
                                                            key={note.id}
                                                            className={`text-xs p-1 rounded cursor-pointer hover:opacity-80 transition-opacity ${
                                                                priorityColors[note.priority as keyof typeof priorityColors]
                                                            } ${isPastDue(note.deadline!) ? 'opacity-75 ring-1 ring-red-400' : ''}`}
                                                            onClick={() => router.push(`/notes/${note.id}`)}
                                                            title={`${note.title} - ${formatTime(note.deadline!)} (${note.category})`}
                                                        >
                                                            <div className='flex items-center gap-1 mb-1'>
                                                                <CategoryIcon className='w-3 h-3' />
                                                                <div className='truncate font-medium flex-1'>
                                                                    {note.title}
                                                                </div>
                                                                {note.isPinned && (
                                                                    <div className='w-2 h-2 bg-orange-500 rounded-full' title='Pinned' />
                                                                )}
                                                            </div>
                                                            <div className='flex items-center gap-1'>
                                                                <Clock className='w-3 h-3' />
                                                                {formatTime(note.deadline!)}
                                                                {isPastDue(note.deadline!) && (
                                                                    <AlertCircle className='w-3 h-3 text-red-600' />
                                                                )}
                                                            </div>
                                                        </div>
                                                    )
                                                })}
                                                {notesForDay.length > 2 && (
                                                    <div className='text-xs text-muted-foreground'>
                                                        +{notesForDay.length - 2} more
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )
                                })}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar */}
                <div className='space-y-6'>
                    {/* Upcoming Deadlines */}
                    <Card>
                        <CardHeader>
                            <CardTitle className='flex items-center gap-2'>
                                <AlertCircle className='w-5 h-5 text-orange-500' />
                                Upcoming Deadlines
                            </CardTitle>
                            <CardDescription>
                                Notes due in the next 7 days
                            </CardDescription>
                        </CardHeader>
                        <CardContent className='space-y-3'>
                            {upcomingDeadlines.length === 0 ? (
                                <p className='text-sm text-muted-foreground text-center py-4'>
                                    No upcoming deadlines
                                </p>
                            ) : (
                                upcomingDeadlines.map(note => {
                                    const CategoryIcon = categoryIcons[note.category as keyof typeof categoryIcons] || FileText
                                    return (
                                        <div 
                                            key={note.id}
                                            className={`p-3 border rounded-lg cursor-pointer hover:bg-muted/50 transition-colors ${
                                                isPastDue(note.deadline!) ? 'border-red-300 bg-red-50' : 'border-border'
                                            }`}
                                            onClick={() => router.push(`/notes/${note.id}`)}
                                        >
                                            <div className='flex items-start justify-between mb-2'>
                                                <div className='flex items-start gap-2 flex-1'>
                                                    <CategoryIcon className='w-4 h-4 mt-0.5 text-muted-foreground' />
                                                    <div className='flex-1'>
                                                        <h4 className='font-medium text-sm line-clamp-2'>
                                                            {note.title}
                                                        </h4>
                                                        <p className='text-xs text-muted-foreground capitalize mt-1'>
                                                            {note.category} note
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className='flex items-center gap-1'>
                                                    {note.isPinned && (
                                                        <div className='w-2 h-2 bg-orange-500 rounded-full' title='Pinned' />
                                                    )}
                                                    {isPastDue(note.deadline!) && (
                                                        <AlertCircle className='w-4 h-4 text-red-500 flex-shrink-0' />
                                                    )}
                                                </div>
                                            </div>
                                            <div className='flex items-center gap-2 mb-2 flex-wrap'>
                                                <Badge className={priorityColors[note.priority as keyof typeof priorityColors]}>
                                                    {note.priority}
                                                </Badge>
                                                <Badge className={statusColors[note.status as keyof typeof statusColors]}>
                                                    {note.status.replace('_', ' ')}
                                                </Badge>
                                                {note.tags && note.tags.length > 0 && (
                                                    <Badge variant="outline" className='text-xs'>
                                                        {note.tags[0]}
                                                        {note.tags.length > 1 && ` +${note.tags.length - 1}`}
                                                    </Badge>
                                                )}
                                            </div>
                                            <div className={`text-xs flex items-center gap-1 ${
                                                isPastDue(note.deadline!) ? 'text-red-600 font-medium' : 'text-muted-foreground'
                                            }`}>
                                                <Clock className='w-3 h-3' />
                                                {formatDeadline(note.deadline!)}
                                                {isPastDue(note.deadline!) && ' (Overdue)'}
                                            </div>
                                        </div>
                                    )
                                })
                            )}
                        </CardContent>
                    </Card>

                    {/* Quick Stats */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Quick Stats</CardTitle>
                        </CardHeader>
                        <CardContent className='space-y-3'>
                            <div className='flex justify-between items-center'>
                                <span className='text-sm text-muted-foreground'>Notes with Deadlines</span>
                                <Badge variant="secondary">{notesWithDeadlines.length}</Badge>
                            </div>
                            <div className='flex justify-between items-center'>
                                <span className='text-sm text-muted-foreground'>High Priority</span>
                                <Badge className='bg-red-100 text-red-800'>
                                    {notesWithDeadlines.filter(n => n.priority === 'high').length}
                                </Badge>
                            </div>
                            <div className='flex justify-between items-center'>
                                <span className='text-sm text-muted-foreground'>In Progress</span>
                                <Badge className='bg-blue-100 text-blue-800'>
                                    {notesWithDeadlines.filter(n => n.status === 'in_progress').length}
                                </Badge>
                            </div>
                            <div className='flex justify-between items-center'>
                                <span className='text-sm text-muted-foreground'>Overdue</span>
                                <Badge className='bg-red-100 text-red-800'>
                                    {notesWithDeadlines.filter(n => n.deadline && isPastDue(n.deadline)).length}
                                </Badge>
                            </div>
                            <div className='flex justify-between items-center'>
                                <span className='text-sm text-muted-foreground'>Pinned Notes</span>
                                <Badge className='bg-orange-100 text-orange-800'>
                                    {notesWithDeadlines.filter(n => n.isPinned).length}
                                </Badge>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}

export default CalendarPage