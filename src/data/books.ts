// src/data/books.ts
export interface Book {
    id: string;
    title: string;
    author: string;
    coverUrl: string;
    totalPages: number;
    pagesRead: number;
}

export const books: Book[] = [
    {
        id: 'b1',
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        coverUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&auto=format&fit=crop',
        totalPages: 180,
        pagesRead: 45,
    },
    {
        id: 'b2',
        title: 'To Kill a Mockingbird',
        author: 'Harper Lee',
        coverUrl: 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w-400&auto=format&fit=crop',
        totalPages: 281,
        pagesRead: 140,
    },
    {
        id: 'b3',
        title: '1984',
        author: 'George Orwell',
        coverUrl: 'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&auto=format&fit=crop',
        totalPages: 328,
        pagesRead: 246,
    },
];