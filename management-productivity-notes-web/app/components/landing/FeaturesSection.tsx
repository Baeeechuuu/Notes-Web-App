import { Bot, Search, Kanban, MessageSquare, Tags, Sparkles } from 'lucide-react'
import React from 'react'

const features = [
    {
        icon: Bot,
        title: "AI-Powered Task Management",
        description: "Automatically organize and prioritize your tasks with intelligent AI algorithms",
        color: "text-purple-400",
        bgColor: "bg-purple-500/10",
    },
    {
        icon: Search,
        title: "Smart Search",
        description: "Find any project or task instantly with intelligent search that understands context",
        color: "text-emerald-400",
        bgColor: "bg-emerald-500/10",
    },
    {
        icon: Kanban,
        title: "Visual Project Boards",
        description: "Beautiful Kanban boards and project views with drag-and-drop functionality",
        color: "text-orange-400",
        bgColor: "bg-orange-500/10",
    },
    {
        icon: MessageSquare,
        title: "AI Project Assistant",
        description: "Ask questions about your projects and get intelligent recommendations from AI",
        color: "text-blue-400",
        bgColor: "bg-blue-500/10",
    },
    {
        icon: Tags,
        title: "Smart Categorization",
        description: "Automatically categorize and label your projects for better organization",
        color: "text-cyan-400",
        bgColor: "bg-cyan-500/10",
    },
    {
        icon: Sparkles,
        title: "AI Insights",
        description: "Get smart suggestions and insights to improve your project workflow",
        color: "text-pink-400",
        bgColor: "bg-pink-500/10",
    },
]

function FeaturesSection() {
    return (
        <section className='py-20 bg-black'>
            <div className='max-w-6xl mx-auto px-4'>
                <div className='text-center mb-16'>
                    <h2 className='text-3xl md:text-4xl font-bold text-white mb-4'>
                        Everything you need for{' '}
                        <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
                            Smart Project Management
                        </span>
                    </h2>
                    <p className="text-lg max-w-2xl mx-auto bg-gradient-to-r from-gray-300 to-gray-500 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(156,163,175,0.3)]">
                        AI-powered features and intelligent workflows to transform your project management experience.
                    </p>

                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className='bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:bg-gray-900/70 hover:border-gray-700 transition-all'
                        >
                            <div className={`w-12 h-12 ${feature.bgColor} rounded-lg flex items-center justify-center mb-4`}>
                                <feature.icon className={`w-6 h-6 ${feature.color}`} />
                            </div>
                            <h3 className='text-xl font-semibold text-white mb-2'>
                                {feature.title}
                            </h3>
                            <p className='text-gray-400'>
                                {feature.description}
                            </p>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    )
}

export default FeaturesSection
