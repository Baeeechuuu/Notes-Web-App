import { NextRequest, NextResponse } from 'next/server'

// Use global storage to persist across requests
declare global {
  var globalNotes: any[] | undefined
}

if (!global.globalNotes) {
  global.globalNotes = []
}

const notes = global.globalNotes

// GET /api/notes/deadlines - Get notes with deadlines for calendar
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')
    
    console.log('GET /api/notes/deadlines - Fetching notes with deadlines')
    console.log('Date range:', { startDate, endDate })
    
    // Filter notes that have deadlines
    let notesWithDeadlines = notes.filter(note => note.deadline)
    
    // If date range is provided, filter by date range
    if (startDate && endDate) {
      const start = new Date(startDate)
      const end = new Date(endDate)
      
      notesWithDeadlines = notesWithDeadlines.filter(note => {
        const noteDeadline = new Date(note.deadline)
        return noteDeadline >= start && noteDeadline <= end
      })
    }
    
    // Sort by deadline (earliest first)
    notesWithDeadlines.sort((a, b) => {
      return new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
    })
    
    console.log(`Found ${notesWithDeadlines.length} notes with deadlines`)
    
    return NextResponse.json({
      success: true,
      notes: notesWithDeadlines,
      count: notesWithDeadlines.length
    })
  } catch (error) {
    console.error('Error fetching notes with deadlines:', error)
    return NextResponse.json({ 
      success: false,
      error: 'Internal server error' 
    }, { status: 500 })
  }
}
