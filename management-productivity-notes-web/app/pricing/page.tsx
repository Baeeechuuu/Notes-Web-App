'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { FileText, ArrowRight } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React from 'react'

function NotFoundRedirect() {
    const router = useRouter()

    React.useEffect(() => {
        // Redirect to notes page after 3 seconds
        const timer = setTimeout(() => {
            router.push('/notes')
        }, 3000)

        return () => clearTimeout(timer)
    }, [router])

    return (
        <div className='container mx-auto px-6 2xl:max-w-[1400px] py-16'>
            <div className='max-w-2xl mx-auto text-center'>
                <Card className='p-8'>
                    <CardHeader>
                        <div className='mx-auto w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center mb-4'>
                            <FileText className='w-8 h-8 text-white' />
                        </div>
                        <CardTitle className='text-2xl mb-4'>
                            Welcome to <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">SmartNotes AI</span>
                        </CardTitle>
                        <CardDescription className='text-base'>
                            This is now a note-taking application! We've simplified the experience to focus on what matters most - organizing your thoughts with AI.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className='space-y-6'>
                        <div className='text-left space-y-3'>
                            <h3 className='font-semibold text-lg'>✨ What's Available:</h3>
                            <ul className='space-y-2 text-sm text-muted-foreground'>
                                <li>• Create and organize notes with smart tagging</li>
                                <li>• AI-powered search across all your notes</li>
                                <li>• Chat with AI about your notes and get insights</li>
                                <li>• Beautiful, clean interface for focused writing</li>
                            </ul>
                        </div>
                        
                        <div className='flex flex-col sm:flex-row gap-4 pt-4'>
                            <Button 
                                className='flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700'
                                onClick={() => router.push('/notes')}
                            >
                                <FileText className='w-4 h-4 mr-2' />
                                Start Taking Notes
                                <ArrowRight className='w-4 h-4 ml-2' />
                            </Button>
                            <Button 
                                variant="outline"
                                onClick={() => router.push('/home')}
                            >
                                Go to Dashboard
                            </Button>
                        </div>
                        
                        <p className='text-xs text-muted-foreground'>
                            Redirecting to notes in 3 seconds...
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}

export default NotFoundRedirect
