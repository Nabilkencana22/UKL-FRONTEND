// src/components/BookItem.tsx
'use client';

import { useState } from 'react';
import { ChevronUp, BookOpen, Star } from 'lucide-react';
import Image from 'next/image';

interface BookItemProps {
    book: {
        id: string;
        title: string;
        author: string;
        coverUrl: string;
        totalPages: number;
        pagesRead: number;
    };
}

/**
 * BookItem Component – Enhanced Design
 */
const BookItem = ({ book }: BookItemProps) => {
    const [pagesRead, setPagesRead] = useState(book.pagesRead);

    const progressPercentage = Math.round((pagesRead / book.totalPages) * 100);

    const getProgressLabel = () => {
        if (progressPercentage < 25) return { label: 'Just Started', color: 'text-blue-500' };
        if (progressPercentage < 50) return { label: 'First Half', color: 'text-green-500' };
        if (progressPercentage < 75) return { label: 'Making Progress', color: 'text-yellow-500' };
        return { label: 'Almost Done', color: 'text-purple-500' };
    };

    const progressInfo = getProgressLabel();

    const handleIncreasePages = () => {
        if (pagesRead < book.totalPages) {
            setPagesRead(pagesRead + 1);
        }
    };

    return (
        <div className="p-6 hover:shadow-md transition-all duration-300">
            <div className="flex items-start gap-6">
                {/* Book Cover */}
                <div className="relative w-20 h-28 rounded-xl overflow-hidden shadow-lg flex-shrink-0 group">
                    <Image
                        src={book.coverUrl}
                        alt={book.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        sizes="80px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                    <div className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded-full">
                        {progressPercentage}%
                    </div>
                </div>

                {/* Book Info */}
                <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-2">
                        <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-1 truncate">
                                {book.title}
                            </h3>
                            <p className="text-gray-600 mb-3">by {book.author}</p>
                        </div>
                        <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                                <Star
                                    key={star}
                                    size={14}
                                    className="fill-yellow-400 text-yellow-400"
                                />
                            ))}
                        </div>
                    </div>

                    {/* Progress Info */}
                    <div className="mb-4">
                        <div className="flex justify-between text-sm mb-2">
                            <div className="flex items-center gap-2">
                                <BookOpen size={14} className="text-gray-400" />
                                <span className="font-medium">
                                    {pagesRead} / {book.totalPages} pages
                                </span>
                            </div>
                            <span className={`font-semibold ${progressInfo.color}`}>
                                {progressInfo.label}
                            </span>
                        </div>

                        <div className="w-full bg-gray-200 rounded-full h-2.5">
                            <div
                                className={`h-2.5 rounded-full bg-gradient-to-r ${progressPercentage < 50
                                        ? 'from-blue-500 to-cyan-500'
                                        : progressPercentage < 75
                                            ? 'from-green-500 to-emerald-500'
                                            : 'from-purple-500 to-pink-500'
                                    }`}
                                style={{ width: `${progressPercentage}%` }}
                            />
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-500">
                            {book.totalPages - pagesRead} pages remaining
                        </div>

                        <div className="flex items-center gap-3">
                            <button className="px-4 py-2 text-sm font-medium text-primary hover:text-secondary transition-colors">
                                View Details
                            </button>
                            <button
                                onClick={handleIncreasePages}
                                disabled={pagesRead >= book.totalPages}
                                className="px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white rounded-lg font-medium hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                            >
                                <ChevronUp size={18} />
                                Add Page
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookItem;