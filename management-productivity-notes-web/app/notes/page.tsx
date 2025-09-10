'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { FileText, Plus, Search, Calendar, Tag, Loader2, Trash2, Check, Pin, Camera, StickyNote, CheckSquare, Users, Filter } from 'lucide-react'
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

const categoryOptions = [
    { value: 'all', label: 'All Notes', icon: FileText, color: 'bg-gray-100 text-gray-800 border-gray-300' },
    { value: 'quick', label: 'Quick Notes', icon: StickyNote, color: 'bg-yellow-100 text-yellow-800 border-yellow-300' },
    { value: 'checklist', label: 'Checklist', icon: CheckSquare, color: 'bg-blue-100 text-blue-800 border-blue-300' },
    { value: 'project', label: 'Project Notes', icon: FileText, color: 'bg-purple-100 text-purple-800 border-purple-300' },
    { value: 'meeting', label: 'Meeting Notes', icon: Users, color: 'bg-green-100 text-green-800 border-green-300' },
    { value: 'photo', label: 'Photo Notes', icon: Camera, color: 'bg-pink-100 text-pink-800 border-pink-300' },
    { value: 'pinned', label: 'Pinned', icon: Pin, color: 'bg-orange-100 text-orange-800 border-orange-300' }
]

function NotesPage() {
    const router = useRouter()
    const [searchTerm, setSearchTerm] = useState('')
    const [selectedTag, setSelectedTag] = useState<string | null>(null)
    const [selectedCategory, setSelectedCategory] = useState<string>('all')
    const [notes, setNotes] = useState<Note[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchNotes()
    }, [])

    const fetchNotes = async () => {
        try {
            const response = await fetch('/api/notes')
            if (response.ok) {
                const data = await response.json()
                // Handle new API response format
                if (data.success && data.notes) {
                    setNotes(data.notes)
                } else {
                    // Fallback for old format
                    setNotes(Array.isArray(data) ? data : [])
                }
            } else {
                console.error('Failed to fetch notes')
            }
        } catch (error) {
            console.error('Error fetching notes:', error)
        } finally {
            setLoading(false)
        }
    }

    const filteredNotes = notes.filter(note => {
        const matchesSearch = note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (note.content && note.content.toLowerCase().includes(searchTerm.toLowerCase())) ||
            (note.tags && note.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase())))
        
        const matchesTag = selectedTag ? (note.tags && note.tags.includes(selectedTag)) : true
        
        const matchesCategory = selectedCategory === 'all' ? true :
            selectedCategory === 'pinned' ? note.isPinned :
            note.category === selectedCategory
        
        return matchesSearch && matchesTag && matchesCategory
    })

    // Sort notes: pinned notes first, then by creation date
    const sortedNotes = [...filteredNotes].sort((a, b) => {
        if (a.isPinned && !b.isPinned) return -1
        if (!a.isPinned && b.isPinned) return 1
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    })

    // Get all unique tags from all notes
    const allTags = Array.from(
        new Set(notes.flatMap(note => note.tags || []))
    ).sort()

    const handleNoteClick = (noteId: number | string) => {
        router.push(`/notes/${noteId}`)
    }

    const handleTagClick = (tag: string) => {
        setSelectedTag(selectedTag === tag ? null : tag)
    }

    const handleDelete = async (noteId: number | string, e: React.MouseEvent) => {
        e.stopPropagation() // Prevent card click
        
        const confirmDelete = confirm('Are you sure you want to delete this note? This action cannot be undone.')
        if (!confirmDelete) return

        try {
            const response = await fetch(`/api/notes/${noteId}`, {
                method: 'DELETE'
            })

            if (!response.ok) {
                const error = await response.json()
                throw new Error(error.error || 'Failed to delete note')
            }

            // Refresh notes list
            fetchNotes()
            console.log('Note deleted successfully')
        } catch (error) {
            console.error('Error deleting note:', error)
            alert('Failed to delete note. Please try again.')
        }
    }

    const toggleNoteCompletion = async (noteId: number | string, currentStatus: string, e: React.MouseEvent) => {
        e.stopPropagation() // Prevent card click
        
        const newStatus = currentStatus === 'completed' ? 'todo' : 'completed'
        
        try {
            const response = await fetch(`/api/notes/${noteId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ status: newStatus })
            })

            if (!response.ok) {
                const error = await response.json()
                throw new Error(error.error || 'Failed to update note status')
            }

            // Refresh notes list to show updated status
            fetchNotes()
            console.log('Note status updated successfully')
        } catch (error) {
            console.error('Error updating note status:', error)
            alert('Failed to update note status. Please try again.')
        }
    }

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        })
    }

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'high': return 'bg-red-100 text-red-800 border-red-300'
            case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-300'
            case 'low': return 'bg-green-100 text-green-800 border-green-300'
            default: return 'bg-gray-100 text-gray-800 border-gray-300'
        }
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'completed': return 'bg-green-100 text-green-800 border-green-300'
            case 'in_progress': return 'bg-blue-100 text-blue-800 border-blue-300'
            case 'todo': return 'bg-gray-100 text-gray-800 border-gray-300'
            default: return 'bg-gray-100 text-gray-800 border-gray-300'
        }
    }

    if (loading) {
        return (
            <div className='min-h-screen bg-background p-6'>
                <div className='max-w-6xl mx-auto'>
                    <div className='flex items-center justify-center py-12'>
                        <Loader2 className='w-8 h-8 animate-spin' />
                        <span className='ml-2'>Loading your projects...</span>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className='min-h-screen bg-background p-6'>
            <div className='max-w-6xl mx-auto space-y-8'>
                {/* Header */}
                <div className='flex justify-between items-center'>
                    <div>
                        <h1 className='text-3xl font-bold'>My Notes</h1>
                        <p className='text-muted-foreground mt-1'>
                            Organize your quick notes, checklists, projects, meetings, and more in one place.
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

                {/* Search and Filters */}
                <div className='flex flex-col sm:flex-row gap-4'>
                    <div className='flex-1 relative'>
                        <Search className='w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground' />
                        <Input
                            placeholder="Search notes by title, content, or tags..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className='pl-10'
                        />
                    </div>
                    
                    {(selectedTag || selectedCategory !== 'all') && (
                        <div className='flex items-center gap-2'>
                            <span className='text-sm text-muted-foreground'>Filters:</span>
                            {selectedTag && (
                                <Badge 
                                    variant="secondary" 
                                    className='cursor-pointer hover:bg-destructive hover:text-destructive-foreground'
                                    onClick={() => setSelectedTag(null)}
                                >
                                    {selectedTag} ×
                                </Badge>
                            )}
                            {selectedCategory !== 'all' && (
                                <Badge 
                                    variant="secondary" 
                                    className='cursor-pointer hover:bg-destructive hover:text-destructive-foreground'
                                    onClick={() => setSelectedCategory('all')}
                                >
                                    {categoryOptions.find(c => c.value === selectedCategory)?.label} ×
                                </Badge>
                            )}
                        </div>
                    )}
                </div>

                {/* Category Filter */}
                <div className='space-y-2'>
                    <h3 className='text-sm font-medium text-muted-foreground flex items-center gap-2'>
                        <Filter className='w-4 h-4' />
                        Filter by category:
                    </h3>
                    <div className='flex flex-wrap gap-2'>
                        {categoryOptions.map(category => {
                            const IconComponent = category.icon
                            return (
                                <Badge
                                    key={category.value}
                                    variant={selectedCategory === category.value ? "default" : "outline"}
                                    className={`cursor-pointer hover:bg-primary hover:text-primary-foreground ${
                                        selectedCategory === category.value ? category.color : ''
                                    }`}
                                    onClick={() => setSelectedCategory(category.value)}
                                >
                                    <IconComponent className='w-3 h-3 mr-1' />
                                    {category.label}
                                </Badge>
                            )
                        })}
                    </div>
                </div>

                {/* Tags Filter */}
                {allTags.length > 0 && (
                    <div className='space-y-2'>
                        <h3 className='text-sm font-medium text-muted-foreground'>Filter by tags:</h3>
                        <div className='flex flex-wrap gap-2'>
                            {allTags.map(tag => (
                                <Badge
                                    key={tag}
                                    variant={selectedTag === tag ? "default" : "outline"}
                                    className='cursor-pointer hover:bg-primary hover:text-primary-foreground'
                                    onClick={() => handleTagClick(tag)}
                                >
                                    <Tag className='w-3 h-3 mr-1' />
                                    {tag}
                                </Badge>
                            ))}
                        </div>
                    </div>
                )}

                {/* Notes Grid */}
                {sortedNotes.length > 0 ? (
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                        {sortedNotes.map((note) => {
                            const categoryInfo = categoryOptions.find(c => c.value === note.category)
                            const CategoryIcon = categoryInfo?.icon || FileText
                            
                            return (
                            <Card 
                                key={note.id} 
                                className={`hover:shadow-lg transition-shadow cursor-pointer border-l-4 relative ${
                                    note.status === 'completed' 
                                        ? 'border-l-green-500 bg-green-50/30 dark:bg-green-950/20' 
                                        : note.isPinned 
                                        ? 'border-l-orange-500 bg-orange-50/20 dark:bg-orange-950/20'
                                        : 'border-l-primary'
                                }`}
                                onClick={() => handleNoteClick(note.id)}
                            >
                                {/* Pin indicator */}
                                {note.isPinned && (
                                    <div className="absolute top-2 right-2 z-10">
                                        <Pin className="w-4 h-4 text-orange-600 fill-orange-200" />
                                    </div>
                                )}
                                
                                <CardHeader className='pb-3'>
                                    <div className='flex items-start justify-between'>
                                        <div className='flex items-start gap-3 flex-1'>
                                            <button
                                                className={`mt-1 flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                                                    note.status === 'completed'
                                                        ? 'bg-green-500 border-green-500 text-white'
                                                        : 'border-gray-300 hover:border-green-400 hover:bg-green-50'
                                                }`}
                                                onClick={(e) => toggleNoteCompletion(note.id, note.status, e)}
                                                title={note.status === 'completed' ? 'Tandai belum selesai' : 'Tandai selesai'}
                                            >
                                                {note.status === 'completed' && (
                                                    <Check className="w-3 h-3" />
                                                )}
                                            </button>
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <CategoryIcon className="w-4 h-4 text-muted-foreground" />
                                                    <Badge variant="outline" className="text-xs">
                                                        {categoryInfo?.label || note.category}
                                                    </Badge>
                                                </div>
                                                <CardTitle className={`text-lg line-clamp-2 pr-2 ${
                                                    note.status === 'completed' 
                                                        ? 'line-through text-muted-foreground' 
                                                        : ''
                                                }`}>
                                                    {note.title}
                                                </CardTitle>
                                            </div>
                                        </div>
                                        <div className='flex flex-col gap-1'>
                                            <Badge className={getPriorityColor(note.priority)}>
                                                {note.priority}
                                            </Badge>
                                            <Badge className={getStatusColor(note.status)}>
                                                {note.status.replace('_', ' ')}
                                            </Badge>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="h-6 w-6 p-0 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                                                onClick={(e) => handleDelete(note.id, e)}
                                            >
                                                <Trash2 className="h-3 w-3" />
                                            </Button>
                                        </div>
                                    </div>
                                </CardHeader>
                                <CardContent className='space-y-4'>
                                    {/* Image for photo notes */}
                                    {note.imageUrl && (
                                        <div className="space-y-2">
                                            <div className="bg-gray-100 rounded p-4 text-center">
                                                <Camera className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                                                <p className="text-sm text-muted-foreground">
                                                    Image: {note.imageUrl.split('/').pop()}
                                                </p>
                                            </div>
                                            {note.imageCaption && (
                                                <p className="text-sm text-muted-foreground italic">
                                                    "{note.imageCaption}"
                                                </p>
                                            )}
                                        </div>
                                    )}
                                    
                                    <CardDescription className={`line-clamp-3 ${
                                        note.status === 'completed' 
                                            ? 'line-through text-muted-foreground/70' 
                                            : ''
                                    }`}>
                                        {note.content || 'No content'}
                                    </CardDescription>
                                    
                                    {note.tags && note.tags.length > 0 && (
                                        <div className='flex flex-wrap gap-1'>
                                            {note.tags.slice(0, 3).map((tag) => (
                                                <Badge key={tag} variant="outline" className='text-xs'>
                                                    {tag}
                                                </Badge>
                                            ))}
                                            {note.tags.length > 3 && (
                                                <Badge variant="outline" className='text-xs'>
                                                    +{note.tags.length - 3}
                                                </Badge>
                                            )}
                                        </div>
                                    )}
                                    
                                    <div className='flex items-center justify-between text-xs text-muted-foreground pt-2 border-t'>
                                        <div className='flex items-center gap-1'>
                                            <Calendar className='w-3 h-3' />
                                            <span>Created {formatDate(note.createdAt)}</span>
                                        </div>
                                        {note.deadline && (
                                            <div className='flex items-center gap-1'>
                                                <span>Due {formatDate(note.deadline)}</span>
                                            </div>
                                        )}
                                    </div>
                                </CardContent>
                            </Card>
                            )
                        })}
                    </div>
                ) : (
                    <div className='text-center py-12'>
                        <div className='w-16 h-16 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center'>
                            <FileText className='w-8 h-8 text-muted-foreground' />
                        </div>
                        <h3 className='text-lg font-medium text-foreground mb-2'>
                            {searchTerm || selectedTag || selectedCategory !== 'all' ? 'No notes found' : 'No notes yet'}
                        </h3>
                        <p className='text-sm text-muted-foreground mb-4'>
                            {searchTerm || selectedTag || selectedCategory !== 'all'
                                ? 'Try adjusting your search or filter criteria.' 
                                : 'Create your first note to get started with organizing your ideas, tasks, and thoughts.'
                            }
                        </p>
                        {!searchTerm && !selectedTag && selectedCategory === 'all' && (
                            <Button 
                                onClick={() => router.push('/notes/create')}
                                className='bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700'
                            >
                                <Plus className='w-4 h-4 mr-2' />
                                Create Your First Note
                            </Button>
                        )}
                    </div>
                )}
            </div>
        </div>
    )
}

export default NotesPage