'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Calendar, Upload, Image, Pin, FileText, CheckSquare, Users, StickyNote, Camera } from 'lucide-react'
import { ArrowLeft, Save, Plus, X, Tag } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React, { useState, useRef } from 'react'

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

const categoryOptions = [
    { value: 'quick', label: 'Quick Notes', description: 'Catatan singkat, ide mendadak, nomor telepon', icon: StickyNote, color: 'bg-yellow-100 text-yellow-800 border-yellow-300' },
    { value: 'checklist', label: 'Checklist / To-Do', description: 'Daftar belanja, tugas kuliah, target harian', icon: CheckSquare, color: 'bg-blue-100 text-blue-800 border-blue-300' },
    { value: 'project', label: 'Project Notes', description: 'Catatan panjang untuk rencana, brainstorming, research', icon: FileText, color: 'bg-purple-100 text-purple-800 border-purple-300' },
    { value: 'meeting', label: 'Meeting / Lecture Notes', description: 'Catatan rapat atau kuliah dengan format terstruktur', icon: Users, color: 'bg-green-100 text-green-800 border-green-300' },
    { value: 'photo', label: 'Photo Notes', description: 'Catatan berupa gambar dengan teks tambahan', icon: Camera, color: 'bg-pink-100 text-pink-800 border-pink-300' }
]

function CreateNotePage() {
    const router = useRouter()
    const [formData, setFormData] = useState({
        title: '',
        content: '',
        priority: 'medium',
        status: 'todo',
        deadline: '',
        tags: [] as string[],
        category: 'project',
        isPinned: false,
        imageUrl: null as string | null,
        imageCaption: ''
    })
    const [newTag, setNewTag] = useState('')
    const [saving, setSaving] = useState(false)
    const [redirectTo, setRedirectTo] = useState<'notes' | 'dashboard'>('dashboard')
    const [uploadingImage, setUploadingImage] = useState(false)
    const fileInputRef = useRef<HTMLInputElement>(null)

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

    const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0]
        if (!file) return

        setUploadingImage(true)
        
        try {
            const formDataUpload = new FormData()
            formDataUpload.append('image', file)

            const response = await fetch('/api/upload/note-image', {
                method: 'POST',
                body: formDataUpload
            })

            if (!response.ok) {
                const error = await response.json()
                throw new Error(error.error || 'Failed to upload image')
            }

            const result = await response.json()
            setFormData(prev => ({
                ...prev,
                imageUrl: result.imageUrl,
                category: 'photo' // Auto-set category to photo when image is uploaded
            }))
            
            console.log('Image uploaded successfully:', result.imageUrl)
        } catch (error) {
            console.error('Error uploading image:', error)
            alert('Failed to upload image. Please try again.')
        } finally {
            setUploadingImage(false)
        }
    }

    const removeImage = () => {
        setFormData(prev => ({
            ...prev,
            imageUrl: null,
            imageCaption: ''
        }))
    }

    const handleSave = async () => {
        if (!formData.title.trim()) {
            alert('Please enter a title for your note')
            return
        }

        setSaving(true)
        
        try {
            const response = await fetch('/api/notes', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            })

            if (!response.ok) {
                const error = await response.json()
                throw new Error(error.error || 'Failed to save note')
            }

            const result = await response.json()
            const savedNote = result.success && result.note ? result.note : result
            console.log('Note saved successfully:', savedNote)
            
            setSaving(false)
            router.push(redirectTo === 'dashboard' ? '/dashboard' : '/notes')
        } catch (error) {
            console.error('Error saving note:', error)
            alert('Failed to save note. Please try again.')
            setSaving(false)
        }
    }

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            e.preventDefault()
            addTag()
        }
    }

    return (
        <div className='container mx-auto px-6 2xl:max-w-[1200px] py-8'>
            {/* Header */}
            <div className='flex items-center gap-4 mb-8'>
                <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => router.back()}
                >
                    <ArrowLeft className='w-4 h-4 mr-2' />
                    Back
                </Button>
                <div>
                    <h1 className='text-3xl font-bold'>Create New Note</h1>
                    <p className='text-muted-foreground'>
                        Choose a category and organize your thoughts, tasks, and ideas
                    </p>
                </div>
            </div>

            <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
                {/* Main Content */}
                <div className='lg:col-span-2 space-y-6'>
                    <Card>
                        <CardHeader>
                            <CardTitle>Note Details</CardTitle>
                            <CardDescription>
                                Add your note content and organize your tasks
                            </CardDescription>
                        </CardHeader>
                        <CardContent className='space-y-6'>
                            {/* Category Selection */}
                            <div className='space-y-3'>
                                <Label>Note Category *</Label>
                                <div className='grid grid-cols-1 md:grid-cols-2 gap-3'>
                                    {categoryOptions.map((category) => {
                                        const IconComponent = category.icon
                                        return (
                                            <div
                                                key={category.value}
                                                className={`p-3 border-2 rounded-lg cursor-pointer transition-all hover:shadow-md ${
                                                    formData.category === category.value 
                                                        ? 'border-primary bg-primary/5' 
                                                        : 'border-border hover:border-primary/50'
                                                }`}
                                                onClick={() => handleInputChange('category', category.value)}
                                            >
                                                <div className='flex items-start gap-3'>
                                                    <IconComponent className='w-5 h-5 mt-0.5 text-primary' />
                                                    <div className='flex-1'>
                                                        <h4 className='font-medium text-sm'>{category.label}</h4>
                                                        <p className='text-xs text-muted-foreground mt-1'>{category.description}</p>
                                                    </div>
                                                    {formData.category === category.value && (
                                                        <div className='w-4 h-4 bg-primary rounded-full flex items-center justify-center'>
                                                            <div className='w-2 h-2 bg-white rounded-full' />
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>

                            {/* Title */}
                            <div className='space-y-2'>
                                <Label htmlFor="title">Title *</Label>
                                <Input
                                    id="title"
                                    placeholder="Enter note title..."
                                    value={formData.title}
                                    onChange={(e) => handleInputChange('title', e.target.value)}
                                    className='text-lg font-medium'
                                />
                            </div>

                            {/* Content */}
                            <div className='space-y-2'>
                                <Label htmlFor="content">Content</Label>
                                <textarea
                                    id="content"
                                    placeholder="Write your note content here... You can add tasks, ideas, or any information you need to remember."
                                    value={formData.content}
                                    onChange={(e) => handleInputChange('content', e.target.value)}
                                    className='w-full min-h-[300px] p-3 border border-border rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent'
                                />
                            </div>

                            {/* Image Upload Section */}
                            <div className='space-y-3'>
                                <Label>Image Attachment</Label>
                                {!formData.imageUrl ? (
                                    <div className='border-2 border-dashed border-border rounded-lg p-6 text-center'>
                                        <Camera className='w-8 h-8 mx-auto mb-2 text-muted-foreground' />
                                        <p className='text-sm text-muted-foreground mb-3'>
                                            Upload an image to create a photo note
                                        </p>
                                        <Button 
                                            type="button"
                                            variant="outline" 
                                            onClick={() => fileInputRef.current?.click()}
                                            disabled={uploadingImage}
                                        >
                                            {uploadingImage ? (
                                                <>
                                                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2"></div>
                                                    Uploading...
                                                </>
                                            ) : (
                                                <>
                                                    <Upload className='w-4 h-4 mr-2' />
                                                    Choose Image
                                                </>
                                            )}
                                        </Button>
                                        <input
                                            ref={fileInputRef}
                                            type="file"
                                            accept="image/*"
                                            onChange={handleImageUpload}
                                            className="hidden"
                                        />
                                        <p className='text-xs text-muted-foreground mt-2'>
                                            Max file size: 5MB. Supported formats: JPG, PNG, GIF
                                        </p>
                                    </div>
                                ) : (
                                    <div className='border rounded-lg p-4 space-y-3'>
                                        <div className='flex items-center justify-between'>
                                            <h4 className='font-medium text-sm'>Uploaded Image</h4>
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="sm"
                                                onClick={removeImage}
                                                className="text-destructive hover:text-destructive"
                                            >
                                                <X className='w-4 h-4' />
                                            </Button>
                                        </div>
                                        <div className='bg-gray-100 rounded p-4 text-center'>
                                            <Image className='w-8 h-8 mx-auto mb-2 text-muted-foreground' />
                                            <p className='text-sm text-muted-foreground'>
                                                Image: {formData.imageUrl?.split('/').pop()}
                                            </p>
                                        </div>
                                        <div className='space-y-2'>
                                            <Label htmlFor="imageCaption">Image Caption</Label>
                                            <Input
                                                id="imageCaption"
                                                placeholder="Add a caption for your image..."
                                                value={formData.imageCaption}
                                                onChange={(e) => handleInputChange('imageCaption', e.target.value)}
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Tags */}
                            <div className='space-y-2'>
                                <Label>Tags</Label>
                                <div className='flex gap-2 mb-3 flex-wrap'>
                                    {formData.tags.map(tag => (
                                        <Badge key={tag} variant="secondary" className='flex items-center gap-1'>
                                            <Tag className='w-3 h-3' />
                                            {tag}
                                            <button
                                                onClick={() => removeTag(tag)}
                                                className='ml-1 hover:text-destructive'
                                            >
                                                <X className='w-3 h-3' />
                                            </button>
                                        </Badge>
                                    ))}
                                </div>
                                <div className='flex gap-2'>
                                    <Input
                                        placeholder="Add a tag..."
                                        value={newTag}
                                        onChange={(e) => setNewTag(e.target.value)}
                                        onKeyPress={handleKeyPress}
                                        className='flex-1'
                                    />
                                    <Button 
                                        type="button" 
                                        variant="outline" 
                                        size="sm"
                                        onClick={addTag}
                                    >
                                        <Plus className='w-4 h-4' />
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar */}
                <div className='space-y-6'>
                    {/* Actions */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Actions</CardTitle>
                        </CardHeader>
                        <CardContent className='space-y-3'>
                            <Button 
                                className='w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700'
                                onClick={handleSave}
                                disabled={saving}
                            >
                                {saving ? (
                                    <>
                                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                                        Saving...
                                    </>
                                ) : (
                                    <>
                                        <Save className='w-4 h-4 mr-2' />
                                        Save Note
                                    </>
                                )}
                            </Button>
                            <Button 
                                variant="outline" 
                                className='w-full'
                                onClick={() => router.push('/notes')}
                            >
                                Cancel
                            </Button>
                            
                            {/* Redirect Option */}
                            <div className='space-y-2'>
                                <Label className='text-xs text-muted-foreground'>After saving, go to:</Label>
                                <div className='flex gap-2'>
                                    <Button
                                        variant={redirectTo === 'dashboard' ? 'default' : 'outline'}
                                        size="sm"
                                        className='flex-1'
                                        onClick={() => setRedirectTo('dashboard')}
                                    >
                                        Dashboard
                                    </Button>
                                    <Button
                                        variant={redirectTo === 'notes' ? 'default' : 'outline'}
                                        size="sm"
                                        className='flex-1'
                                        onClick={() => setRedirectTo('notes')}
                                    >
                                        Notes List
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Priority & Status */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Organization</CardTitle>
                        </CardHeader>
                        <CardContent className='space-y-4'>
                            {/* Pin Toggle */}
                            <div className='space-y-2'>
                                <Label>Pin Note</Label>
                                <div className='flex items-center justify-between p-3 border rounded-lg'>
                                    <div className='flex items-center gap-2'>
                                        <Pin className='w-4 h-4 text-muted-foreground' />
                                        <span className='text-sm'>Pin to top</span>
                                    </div>
                                    <button
                                        type="button"
                                        className={`w-12 h-6 rounded-full transition-colors ${
                                            formData.isPinned ? 'bg-primary' : 'bg-gray-200'
                                        }`}
                                        onClick={() => setFormData(prev => ({ ...prev, isPinned: !prev.isPinned }))}
                                    >
                                        <div className={`w-5 h-5 rounded-full bg-white transition-transform ${
                                            formData.isPinned ? 'translate-x-6' : 'translate-x-0.5'
                                        }`} />
                                    </button>
                                </div>
                            </div>
                            {/* Priority */}
                            <div className='space-y-2'>
                                <Label>Priority</Label>
                                <select
                                    value={formData.priority}
                                    onChange={(e) => handleInputChange('priority', e.target.value)}
                                    className='w-full p-2 border border-border rounded-md bg-background'
                                >
                                    {priorityOptions.map(option => (
                                        <option key={option.value} value={option.value}>
                                            {option.label}
                                        </option>
                                    ))}
                                </select>
                                <div className='flex justify-center'>
                                    <Badge className={priorityOptions.find(p => p.value === formData.priority)?.color}>
                                        {priorityOptions.find(p => p.value === formData.priority)?.label}
                                    </Badge>
                                </div>
                            </div>

                            {/* Status */}
                            <div className='space-y-2'>
                                <Label>Status</Label>
                                <select
                                    value={formData.status}
                                    onChange={(e) => handleInputChange('status', e.target.value)}
                                    className='w-full p-2 border border-border rounded-md bg-background'
                                >
                                    {statusOptions.map(option => (
                                        <option key={option.value} value={option.value}>
                                            {option.label}
                                        </option>
                                    ))}
                                </select>
                                <div className='flex justify-center'>
                                    <Badge className={statusOptions.find(s => s.value === formData.status)?.color}>
                                        {statusOptions.find(s => s.value === formData.status)?.label}
                                    </Badge>
                                </div>
                            </div>

                            {/* Deadline */}
                            <div className='space-y-2'>
                                <Label htmlFor="deadline">Deadline</Label>
                                <div className='relative'>
                                    <Calendar className='absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4' />
                                    <Input
                                        id="deadline"
                                        type="datetime-local"
                                        value={formData.deadline}
                                        onChange={(e) => handleInputChange('deadline', e.target.value)}
                                        className='pl-10'
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}

export default CreateNotePage
