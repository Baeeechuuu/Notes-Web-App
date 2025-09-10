import { NextRequest, NextResponse } from 'next/server'

// Use global storage to persist across requests
declare global {
  var globalNotes: any[] | undefined
  var globalNextId: number | undefined
}

if (!global.globalNotes) {
  global.globalNotes = []
}

if (!global.globalNextId) {
  global.globalNextId = 1
}

const notes = global.globalNotes
let nextId = global.globalNextId

// GET /api/notes - Get all notes
export async function GET() {
  try {
    console.log('GET /api/notes - Fetching all notes')
    console.log('Current notes:', notes)
    
    return NextResponse.json({
      success: true,
      notes: notes,
      count: notes.length
    })
  } catch (error) {
    console.error('Error fetching notes:', error)
    return NextResponse.json({ 
      success: false,
      error: 'Internal server error' 
    }, { status: 500 })
  }
}

// POST /api/notes - Create a new note
export async function POST(request: NextRequest) {
  try {
    console.log('POST /api/notes - Creating new note')
    
    const body = await request.json()
    console.log('Request body:', body)
    const { title, content, priority, status, deadline, tags, category, isPinned, imageUrl, imageCaption } = body

    if (!title?.trim()) {
      console.log('Title is missing')
      return NextResponse.json({ 
        success: false,
        error: 'Title is required' 
      }, { status: 400 })
    }

    // Create new note
    const newNote = {
      id: nextId++,
      title: title.trim(),
      content: content || '',
      priority: priority || 'medium',
      status: status || 'todo',
      deadline: deadline || null,
      tags: tags || [],
      category: category || 'project',
      isPinned: isPinned || false,
      imageUrl: imageUrl || null,
      imageCaption: imageCaption || null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    // Add to in-memory storage
    notes.push(newNote)
    
    // Update global nextId
    global.globalNextId = nextId
    
    console.log('Created note:', newNote)
    console.log('Total notes now:', notes.length)
    
    return NextResponse.json({
      success: true,
      note: newNote,
      message: 'Note created successfully'
    }, { status: 201 })
  } catch (error) {
    console.error('Error creating note:', error)
    return NextResponse.json({ 
      success: false,
      error: 'Internal server error', 
      details: error.message 
    }, { status: 500 })
  }
}
