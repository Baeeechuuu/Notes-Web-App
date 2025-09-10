'use client'

import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { SignOutButton, useUser } from '@clerk/nextjs'
import { LogOut, User, Moon, Sun, Bell, Shield, Palette } from 'lucide-react'
import { useTheme } from 'next-themes'
import React, { useState, useEffect } from 'react'

function Settings() {
    const { user } = useUser()
    const { theme, setTheme } = useTheme()
    const [mounted, setMounted] = useState(false)
    const [notifications, setNotifications] = useState(true)
    const [emailUpdates, setEmailUpdates] = useState(true)
    const [autoSave, setAutoSave] = useState(true)

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) {
        return (
            <div className='min-h-screen bg-background flex items-center justify-center p-6'>
                <div className='flex flex-col items-center justify-center'>
                    <div className='animate-spin rounded-full h-6 w-6 border-b-2 border-foreground mb-4'></div>
                    <div className='text-foreground'>Loading Settings...</div>
                </div>
            </div>
        )
    }


    return (
        <div className='container mx-auto px-6 2xl:max-w-[1200px] py-8'>
            <div className='mb-8'>
                <h1 className='text-3xl font-bold mb-2'>Settings</h1>
                <p className='text-muted-foreground'>
                    Manage your account and application preferences
                </p>
            </div>

            <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
                {/* User Profile */}
                <div className='lg:col-span-1'>
                    <Card>
                        <CardHeader>
                            <CardTitle className='flex items-center gap-2'>
                                <User className='w-5 h-5' />
                                Profile
                            </CardTitle>
                        </CardHeader>
                        <CardContent className='space-y-4'>
                            <div className='flex items-center gap-4'>
                                <div className='w-16 h-16 rounded-full flex-shrink-0 overflow-hidden ring-2 ring-primary/20'>
                                    {user?.imageUrl ? (
                                        <img
                                            src={user.imageUrl}
                                            alt="profile"
                                            className='w-16 h-16 rounded-full object-cover'
                                        />
                                    ) : (
                                        <div className='w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center'>
                                            <User className='h-8 w-8 text-primary' />
                                        </div>
                                    )}
                                </div>
                                <div>
                                    <h3 className='font-semibold'>
                                        {user?.fullName || 'User'}
                                    </h3>
                                    <p className='text-sm text-muted-foreground'>
                                        {user?.primaryEmailAddress?.emailAddress || 'No email'}
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Settings */}
                <div className='lg:col-span-2 space-y-6'>
                    {/* Appearance */}
                    <Card>
                        <CardHeader>
                            <CardTitle className='flex items-center gap-2'>
                                <Palette className='w-5 h-5' />
                                Appearance
                            </CardTitle>
                            <CardDescription>
                                Customize the look and feel of the application
                            </CardDescription>
                        </CardHeader>
                        <CardContent className='space-y-4'>
                            <div className='flex items-center justify-between'>
                                <div className='flex items-center gap-3'>
                                    {theme === 'dark' ? (
                                        <Moon className='w-5 h-5 text-muted-foreground' />
                                    ) : (
                                        <Sun className='w-5 h-5 text-muted-foreground' />
                                    )}
                                    <div>
                                        <Label className='text-sm font-medium'>
                                            Dark Mode
                                        </Label>
                                        <p className='text-xs text-muted-foreground'>
                                            Switch between light and dark themes
                                        </p>
                                    </div>
                                </div>
                                <Switch
                                    checked={theme === 'dark'}
                                    onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Notifications */}
                    <Card>
                        <CardHeader>
                            <CardTitle className='flex items-center gap-2'>
                                <Bell className='w-5 h-5' />
                                Notifications
                            </CardTitle>
                            <CardDescription>
                                Configure how you receive notifications
                            </CardDescription>
                        </CardHeader>
                        <CardContent className='space-y-4'>
                            <div className='flex items-center justify-between'>
                                <div>
                                    <Label className='text-sm font-medium'>
                                        Push Notifications
                                    </Label>
                                    <p className='text-xs text-muted-foreground'>
                                        Receive notifications about deadlines and reminders
                                    </p>
                                </div>
                                <Switch
                                    checked={notifications}
                                    onCheckedChange={setNotifications}
                                />
                            </div>
                            <div className='flex items-center justify-between'>
                                <div>
                                    <Label className='text-sm font-medium'>
                                        Email Updates
                                    </Label>
                                    <p className='text-xs text-muted-foreground'>
                                        Get email notifications for important updates
                                    </p>
                                </div>
                                <Switch
                                    checked={emailUpdates}
                                    onCheckedChange={setEmailUpdates}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Productivity */}
                    <Card>
                        <CardHeader>
                            <CardTitle className='flex items-center gap-2'>
                                <Shield className='w-5 h-5' />
                                Productivity
                            </CardTitle>
                            <CardDescription>
                                Settings to help you stay productive
                            </CardDescription>
                        </CardHeader>
                        <CardContent className='space-y-4'>
                            <div className='flex items-center justify-between'>
                                <div>
                                    <Label className='text-sm font-medium'>
                                        Auto-save Notes
                                    </Label>
                                    <p className='text-xs text-muted-foreground'>
                                        Automatically save your notes as you type
                                    </p>
                                </div>
                                <Switch
                                    checked={autoSave}
                                    onCheckedChange={setAutoSave}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Account Actions */}
                    <Card>
                        <CardHeader>
                            <CardTitle>Account</CardTitle>
                            <CardDescription>
                                Manage your account settings
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <SignOutButton>
                                <Button
                                    variant='destructive'
                                    className='inline-flex items-center gap-2 cursor-pointer'
                                >
                                    <LogOut className='h-4 w-4' />
                                    Sign Out
                                </Button>
                            </SignOutButton>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}

export default Settings
