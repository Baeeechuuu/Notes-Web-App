import { Bot } from 'lucide-react'
import React from 'react'

function Footer() {
    return (
        <footer className='border-t border-gray-800 py-5 bg-black'>
            <div className='max-w-6xl mx-auto px-4'>
                <div className='flex flex-col md:flex-row justify-between items-center'>
                    <div className='flex items-center space-x-2 mb-4 md:mb-0'>
                        <div className='w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg flex items-center justify-center'>
                            <Bot className='w-5 h-5 text-white' />
                        </div>
                        <span className='text-xl font-bold text-white'>SmartNotes AI</span>
                    </div>
                    <div className='text-gray-500 text-sm'>
                        &copy; {new Date().getFullYear()} SmartNotes AI. AI-powered note-taking platform.
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
