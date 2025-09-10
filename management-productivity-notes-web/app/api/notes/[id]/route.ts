import { NextRequest, NextResponse } from 'next/server'

// Import the same in-memory storage (in real app, this would be a shared module)
// For simplicity, we'll recreate the storage reference
declare global {
  var globalNotes: any[] | undefined
}

// Use global storage to persist across requests
if (!global.globalNotes) {
  global.globalNotes = []
}

const notes = global.globalNotes

// GET /api/notes/[id] - Get a specific note
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    console.log('GET /api/notes/[id] - Fetching note with id:', params.id)
    
    const noteId = parseInt(params.id)
    const note = notes.find(n => n.id === noteId)

    if (!note) {
      return NextResponse.json({ 
        success: false,
        error: 'Note not found' 
      }, { status: 404 })
    }

    return NextResponse.json({
      success: true,
      note: note
    })
  } catch (error) {
    console.error('Error fetching note:', error)
    return NextResponse.json({ 
      success: false,
      error: 'Internal server error' 
    }, { status: 500 })
  }
}

// PUT /api/notes/[id] - Update a note
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    console.log('PUT /api/notes/[id] - Updating note with id:', params.id)
    
    const noteId = parseInt(params.id)
    const noteIndex = notes.findIndex(n => n.id === noteId)

    if (noteIndex === -1) {
      return NextResponse.json({ 
        success: false,
        error: 'Note not found' 
      }, { status: 404 })
    }

    const body = await request.json()
    const { title, content, priority, status, deadline, tags, category, isPinned, imageUrl, imageCaption } = body

    // Update the note
    const updatedNote = {
      ...notes[noteIndex],
      title: title?.trim() || notes[noteIndex].title,
      content: content !== undefined ? content : notes[noteIndex].content,
      priority: priority || notes[noteIndex].priority,
      status: status || notes[noteIndex].status,
      deadline: deadline !== undefined ? deadline : notes[noteIndex].deadline,
      tags: tags !== undefined ? tags : notes[noteIndex].tags,
      category: category || notes[noteIndex].category,
      isPinned: isPinned !== undefined ? isPinned : notes[noteIndex].isPinned,
      imageUrl: imageUrl !== undefined ? imageUrl : notes[noteIndex].imageUrl,
      imageCaption: imageCaption !== undefined ? imageCaption : notes[noteIndex].imageCaption,
      updatedAt: new Date().toISOString()
    }

    notes[noteIndex] = updatedNote
    
    console.log('Updated note:', updatedNote)
    
    return NextResponse.json({
      success: true,
      note: updatedNote,
      message: 'Note updated successfully'
    })
  } catch (error) {
    console.error('Error updating note:', error)
    return NextResponse.json({ 
      success: false,
      error: 'Internal server error' 
    }, { status: 500 })
  }
}

// DELETE /api/notes/[id] - Delete a note
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    console.log('DELETE /api/notes/[id] - Deleting note with id:', params.id)
    
    const noteId = parseInt(params.id)
    const noteIndex = notes.findIndex(n => n.id === noteId)

    if (noteIndex === -1) {
      return NextResponse.json({ 
        success: false,
        error: 'Note not found' 
      }, { status: 404 })
    }

    // Remove the note from array
    const deletedNote = notes.splice(noteIndex, 1)[0]
    
    console.log('Deleted note:', deletedNote)
    console.log('Remaining notes:', notes.length)
    
    return NextResponse.json({ 
      success: true,
      message: 'Note deleted successfully',
      deletedNote: deletedNote
    })
  } catch (error) {
    console.error('Error deleting note:', error)
    return NextResponse.json({ 
      success: false,
      error: 'Internal server error' 
    }, { status: 500 })
  }
}
