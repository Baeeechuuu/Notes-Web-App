'use client'

import React, { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ArrowLeft, Edit, Save, X, Calendar, Tag, Loader2, Trash2, Check } from 'lucide-react'

const priorityOptions = [
    { value: 'low', label: 'Low', color: 'bg-green-100 text-green-800 border-green-300' },
    { value: 'medium', label: 'Medium', color: 'bg-yellow-100 text-yellow-800 border-yellow-300' },
    { value: 'high', label: 'High', color: 'bg-red-100 text-red-800 border-red-300' }
]

const statusOptions = [
    { value: 'todo', label: 'To Do', color: 'bg-gray-100 text-gray-800 border-gray-300' },
    { value: 'in_progress', label: 'In Progress', color: 'bg-blue-100 text-blue-800 border-blue-300' },
    { value: 'completed', label: 'Completed', color: 'bg-green-100 text-green-800 border-green-300' }
]

interface Note {
    id: number | string
    title: string
    content: string | null
    priority: string
    status: string
    deadline: string | null
    tags: string[] | null
    createdAt: string
    updatedAt: string
}

function ViewNotePage() {
    const router = useRouter()
    const params = useParams()
    const [note, setNote] = useState<Note | null>(null)
    const [loading, setLoading] = useState(true)
    const [isEditing, setIsEditing] = useState(false)
    const [saving, setSaving] = useState(false)
    const [deleting, setDeleting] = useState(false)
    const [formData, setFormData] = useState({
        title: '',
        content: '',
        priority: 'medium',
        status: 'todo',
        deadline: '',
        tags: [] as string[]
    })
    const [newTag, setNewTag] = useState('')

    useEffect(() => {
        if (params.id) {
            fetchNote(params.id as string)
        }
    }, [params.id])

    const fetchNote = async (id: string) => {
        try {
            const response = await fetch(`/api/notes/${id}`)
            if (response.ok) {
                const data = await response.json()
                // Handle new API response format
                const noteData = data.success && data.note ? data.note : data
                setNote(noteData)
                setFormData({
                    title: noteData.title,
                    content: noteData.content || '',
                    priority: noteData.priority,
                    status: noteData.status,
                    deadline: noteData.deadline ? new Date(noteData.deadline).toISOString().slice(0, 16) : '',
                    tags: noteData.tags || []
                })
            } else {
                console.error('Failed to fetch note')
                router.push('/notes')
            }
        } catch (error) {
            console.error('Error fetching note:', error)
            router.push('/notes')
        } finally {
            setLoading(false)
        }
    }

    const handleInputChange = (field: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }))
    }

    const addTag = () => {
        if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
            setFormData(prev => ({
                ...prev,
                tags: [...prev.tags, newTag.trim()]
            }))
            setNewTag('')
        }
    }

    const removeTag = (tagToRemove: string) => {
        setFormData(prev => ({
            ...prev,
            tags: prev.tags.filter(tag => tag !== tagToRemove)
        }))
    }

    const handleSave = async () => {
        if (!formData.title.trim()) {
            alert('Please enter a title for your note')
            return
        }

        setSaving(true)
        
        try {
            const response = await fetch(`/api/notes/${params.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            })

            if (!response.ok) {
                const error = await response.json()
                throw new Error(error.error || 'Failed to update note')
            }

            const result = await response.json()
            const updatedNote = result.success && result.note ? result.note : result
            setNote(updatedNote)
            setIsEditing(false)
            console.log('Note updated successfully:', updatedNote)
        } catch (error) {
            console.error('Error updating note:', error)
            alert('Failed to update note. Please try again.')
        } finally {
            setSaving(false)
        }
    }

    const handleDelete = async () => {
        if (!params.id) return
        
        const confirmDelete = confirm('Are you sure you want to delete this note? This action cannot be undone.')
        if (!confirmDelete) return

        setDeleting(true)
        
        try {
            const response = await fetch(`/api/notes/${params.id}`, {
                method: 'DELETE'
            })

            if (!response.ok) {
                const error = await response.json()
                throw new Error(error.error || 'Failed to delete note')
            }

            console.log('Note deleted successfully')
            router.push('/notes')
        } catch (error) {
            console.error('Error deleting note:', error)
            alert('Failed to delete note. Please try again.')
        } finally {
            setDeleting(false)
        }
    }

    const toggleNoteCompletion = async () => {
        if (!note) return
        
        const newStatus = note.status === 'completed' ? 'todo' : 'completed'
        
        try {
            const response = await fetch(`/api/notes/${params.id}`, {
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

            const result = await response.json()
            const updatedNote = result.success && result.note ? result.note : result
            setNote(updatedNote)
            console.log('Note status updated successfully')
        } catch (error) {
            console.error('Error updating note status:', error)
            alert('Failed to update note status. Please try again.')
        }
    }

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            e.preventDefault()
            addTag()
        }
    }

    const getPriorityColor = (priority: string) => {
        const option = priorityOptions.find(opt => opt.value === priority)
        return option ? option.color : 'bg-gray-100 text-gray-800 border-gray-300'
    }

    const getStatusColor = (status: string) => {
        const option = statusOptions.find(opt => opt.value === status)
        return option ? option.color : 'bg-gray-100 text-gray-800 border-gray-300'
    }

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })
    }

    if (loading) {
        return (
            <div className='min-h-screen bg-background p-6'>
                <div className='max-w-4xl mx-auto'>
                    <div className='flex items-center justify-center py-12'>
                        <Loader2 className='w-8 h-8 animate-spin' />
                        <span className='ml-2'>Loading project...</span>
                    </div>
                </div>
            </div>
        )
    }

    if (!note) {
        return (
            <div className='min-h-screen bg-background p-6'>
                <div className='max-w-4xl mx-auto'>
                    <div className='text-center py-12'>
                        <h2 className='text-2xl font-bold mb-2'>Project not found</h2>
                        <p className='text-muted-foreground mb-4'>The project you're looking for doesn't exist.</p>
                        <Button onClick={() => router.push('/notes')}>
                            Back to Projects
                        </Button>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className='min-h-screen bg-background p-6'>
            <div className='max-w-4xl mx-auto space-y-6'>
                {/* Header */}
                <div className='flex items-center justify-between'>
                    <div className='flex items-center gap-4'>
                        <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => router.back()}
                        >
                            <ArrowLeft className='w-4 h-4 mr-2' />
                            Back
                        </Button>
                        <div className='flex items-center gap-4'>
                            {!isEditing && (
                                <button
                                    className={`flex-shrink-0 w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${
                                        note.status === 'completed'
                                            ? 'bg-green-500 border-green-500 text-white'
                                            : 'border-gray-300 hover:border-green-400 hover:bg-green-50'
                                    }`}
                                    onClick={toggleNoteCompletion}
                                    title={note.status === 'completed' ? 'Tandai belum selesai' : 'Tandai selesai'}
                                >
                                    {note.status === 'completed' && (
                                        <Check className="w-4 h-4" />
                                    )}
                                </button>
                            )}
                            <div>
                                <h1 className={`text-2xl font-bold ${
                                    note.status === 'completed' ? 'line-through text-muted-foreground' : ''
                                }`}>
                                    {isEditing ? 'Edit Project' : 'Project Details'}
                                </h1>
                                <p className='text-muted-foreground'>
                                    {isEditing ? 'Make changes to your project' : 'View and manage your project'}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className='flex items-center gap-2'>
                        {isEditing ? (
                            <>
                                <Button 
                                    variant="outline" 
                                    onClick={() => {
                                        setIsEditing(false)
                                        // Reset form data
                                        setFormData({
                                            title: note.title,
                                            content: note.content || '',
                                            priority: note.priority,
                                            status: note.status,
                                            deadline: note.deadline ? new Date(note.deadline).toISOString().slice(0, 16) : '',
                                            tags: note.tags || []
                                        })
                                    }}
                                >
                                    <X className='w-4 h-4 mr-2' />
                                    Cancel
                                </Button>
                                <Button onClick={handleSave} disabled={saving}>
                                    {saving ? (
                                        <Loader2 className='w-4 h-4 mr-2 animate-spin' />
                                    ) : (
                                        <Save className='w-4 h-4 mr-2' />
                                    )}
                                    {saving ? 'Saving...' : 'Save Changes'}
                                </Button>
                            </>
                        ) : (
                            <>
                                <Button onClick={() => setIsEditing(true)}>
                                    <Edit className='w-4 h-4 mr-2' />
                                    Edit Project
                                </Button>
                                <Button 
                                    variant="destructive" 
                                    onClick={handleDelete}
                                    disabled={deleting}
                                >
                                    {deleting ? (
                                        <Loader2 className='w-4 h-4 mr-2 animate-spin' />
                                    ) : (
                                        <Trash2 className='w-4 h-4 mr-2' />
                                    )}
                                    {deleting ? 'Deleting...' : 'Delete'}
                                </Button>
                            </>
                        )}
                    </div>
                </div>

                <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
                    {/* Main Content */}
                    <div className='lg:col-span-2 space-y-6'>
                        <Card>
                            <CardHeader>
                                <CardTitle>{isEditing ? 'Edit Project' : 'Project Details'}</CardTitle>
                                <CardDescription>
                                    {isEditing ? 'Update your project information' : 'View your project details'}
                                </CardDescription>
                            </CardHeader>
                            <CardContent className='space-y-6'>
                                {/* Title */}
                                <div className='space-y-2'>
                                    <Label htmlFor="title">Title *</Label>
                                    {isEditing ? (
                                        <Input
                                            id="title"
                                            placeholder="Enter project title..."
                                            value={formData.title}
                                            onChange={(e) => handleInputChange('title', e.target.value)}
                                            className='text-lg font-medium'
                                        />
                                    ) : (
                                        <h2 className={`text-2xl font-bold ${
                                            note.status === 'completed' ? 'line-through text-muted-foreground' : ''
                                        }`}>{note.title}</h2>
                                    )}
                                </div>

                                {/* Content */}
                                <div className='space-y-2'>
                                    <Label htmlFor="content">Description</Label>
                                    {isEditing ? (
                                        <textarea
                                            id="content"
                                            placeholder="Write your project description here..."
                                            value={formData.content}
                                            onChange={(e) => handleInputChange('content', e.target.value)}
                                            className='w-full min-h-[300px] p-3 border border-border rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent'
                                        />
                                    ) : (
                                        <div className='bg-muted/50 p-4 rounded-lg min-h-[200px]'>
                                            <p className={`whitespace-pre-wrap text-sm leading-relaxed ${
                                                note.status === 'completed' ? 'line-through text-muted-foreground/70' : ''
                                            }`}>
                                                {note.content || 'No description provided.'}
                                            </p>
                                        </div>
                                    )}
                                </div>

                                {/* Tags */}
                                <div className='space-y-2'>
                                    <Label>Tags</Label>
                                    {isEditing ? (
                                        <div className='space-y-3'>
                                            <div className='flex gap-2'>
                                                <Input
                                                    placeholder="Add a tag..."
                                                    value={newTag}
                                                    onChange={(e) => setNewTag(e.target.value)}
                                                    onKeyPress={handleKeyPress}
                                                    className='flex-1'
                                                />
                                                <Button type="button" variant="outline" onClick={addTag}>
                                                    Add Tag
                                                </Button>
                                            </div>
                                            <div className='flex flex-wrap gap-2'>
                                                {formData.tags.map((tag) => (
                                                    <Badge key={tag} variant="secondary" className='cursor-pointer hover:bg-destructive hover:text-destructive-foreground' onClick={() => removeTag(tag)}>
                                                        <Tag className='w-3 h-3 mr-1' />
                                                        {tag}
                                                        <X className='w-3 h-3 ml-1' />
                                                    </Badge>
                                                ))}
                                            </div>
                                        </div>
                                    ) : (
                                        <div className='flex flex-wrap gap-2'>
                                            {note.tags && note.tags.length > 0 ? (
                                                note.tags.map((tag) => (
                                                    <Badge key={tag} variant="outline">
                                                        <Tag className='w-3 h-3 mr-1' />
                                                        {tag}
                                                    </Badge>
                                                ))
                                            ) : (
                                                <p className='text-muted-foreground text-sm'>No tags</p>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Sidebar */}
                    <div className='space-y-6'>
                        {/* Project Status */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Project Status</CardTitle>
                            </CardHeader>
                            <CardContent className='space-y-4'>
                                {/* Priority */}
                                <div className='space-y-2'>
                                    <Label>Priority</Label>
                                    {isEditing ? (
                                        <Select value={formData.priority} onValueChange={(value) => handleInputChange('priority', value)}>
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {priorityOptions.map(option => (
                                                    <SelectItem key={option.value} value={option.value}>
                                                        {option.label}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    ) : (
                                        <Badge className={getPriorityColor(note.priority)}>
                                            {priorityOptions.find(opt => opt.value === note.priority)?.label || note.priority}
                                        </Badge>
                                    )}
                                </div>

                                {/* Status */}
                                <div className='space-y-2'>
                                    <Label>Status</Label>
                                    {isEditing ? (
                                        <Select value={formData.status} onValueChange={(value) => handleInputChange('status', value)}>
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {statusOptions.map(option => (
                                                    <SelectItem key={option.value} value={option.value}>
                                                        {option.label}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    ) : (
                                        <Badge className={getStatusColor(note.status)}>
                                            {statusOptions.find(opt => opt.value === note.status)?.label || note.status}
                                        </Badge>
                                    )}
                                </div>

                                {/* Deadline */}
                                <div className='space-y-2'>
                                    <Label>Deadline</Label>
                                    {isEditing ? (
                                        <Input
                                            type="datetime-local"
                                            value={formData.deadline}
                                            onChange={(e) => handleInputChange('deadline', e.target.value)}
                                        />
                                    ) : (
                                        <div className='flex items-center gap-2'>
                                            <Calendar className='w-4 h-4 text-muted-foreground' />
                                            <span className='text-sm'>
                                                {note.deadline ? formatDate(note.deadline) : 'No deadline set'}
                                            </span>
                                        </div>
                                    )}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Project Info */}
                        <Card>
                            <CardHeader>
                                <CardTitle>Project Info</CardTitle>
                            </CardHeader>
                            <CardContent className='space-y-3'>
                                <div>
                                    <Label className='text-xs text-muted-foreground'>Created</Label>
                                    <p className='text-sm'>{formatDate(note.createdAt)}</p>
                                </div>
                                <div>
                                    <Label className='text-xs text-muted-foreground'>Last Updated</Label>
                                    <p className='text-sm'>{formatDate(note.updatedAt)}</p>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ViewNotePage