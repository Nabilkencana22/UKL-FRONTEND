// src/components/WriterItem.tsx
'use client';

import { useState } from 'react';
import { UserPlus, UserCheck, BookOpen, Award, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { Writer } from '@/data/writers';

interface WriterItemProps {
    writer: Writer;
}

/**
 * WriterItem Component – Card Design with Enhanced Features
 */
const WriterItem = ({ writer }: WriterItemProps) => {
    const [isFollowing, setIsFollowing] = useState(false);

    const toggleFollow = () => {
        setIsFollowing(!isFollowing);
    };

    const followersCount = isFollowing
        ? writer.followers + 1
        : writer.followers;

    return (
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300">
            {/* Header */}
            <div className="p-6">
                <div className="flex items-start gap-4">
                    {/* Avatar */}
                    <Link href={`/writers/${writer.id}`} className="group relative flex-shrink-0">
                        <div className="w-20 h-20 rounded-xl overflow-hidden border-4 border-white shadow-lg">
                            <img
                                src={writer.avatarUrl}
                                alt={writer.name}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                        </div>
                        <div className="absolute -bottom-1 -right-1 bg-primary text-white p-1 rounded-full">
                            <Award size={14} />
                        </div>
                    </Link>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <Link href={`/writers/${writer.id}`}>
                                    <h3 className="text-xl font-bold text-gray-900 hover:text-primary transition-colors">
                                        {writer.name}
                                    </h3>
                                </Link>
                                <div className="flex items-center gap-2 mt-1">
                                    <BookOpen size={14} className="text-gray-400" />
                                    <span className="text-sm text-gray-600">
                                        {Math.floor(Math.random() * 20) + 5} books published
                                    </span>
                                </div>
                            </div>

                            {/* Follow Button */}
                            <button
                                onClick={toggleFollow}
                                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${isFollowing
                                        ? 'bg-green-50 text-green-700 border border-green-200 hover:bg-green-100'
                                        : 'bg-primary text-white hover:bg-secondary'
                                    }`}
                            >
                                {isFollowing ? (
                                    <>
                                        <UserCheck size={18} />
                                        Following
                                    </>
                                ) : (
                                    <>
                                        <UserPlus size={18} />
                                        Follow
                                    </>
                                )}
                            </button>
                        </div>

                        {/* Bio */}
                        <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                            {writer.bio}
                        </p>

                        {/* Stats */}
                        <div className="flex items-center justify-between">
                            <div className="text-center">
                                <div className="text-2xl font-bold text-gray-900">
                                    {(followersCount / 1000).toFixed(1)}K
                                </div>
                                <div className="text-xs text-gray-500">Followers</div>
                            </div>

                            <div className="h-8 w-px bg-gray-200"></div>

                            <div className="text-center">
                                <div className="text-2xl font-bold text-gray-900">
                                    {Math.floor(Math.random() * 5) + 4}.{Math.floor(Math.random() * 9)}
                                </div>
                                <div className="text-xs text-gray-500">Rating</div>
                            </div>

                            <div className="h-8 w-px bg-gray-200"></div>

                            <Link
                                href={`/writers/${writer.id}`}
                                className="flex items-center gap-2 text-primary hover:text-secondary font-medium"
                            >
                                View Profile
                                <ExternalLink size={16} />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
                <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">
                        Last active: {Math.floor(Math.random() * 24)} hours ago
                    </span>
                    <div className="flex gap-2">
                        {['Fiction', 'Novel', 'Classic'].map((tag) => (
                            <span
                                key={tag}
                                className="px-3 py-1 bg-white border border-gray-200 rounded-full text-xs text-gray-600"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WriterItem;