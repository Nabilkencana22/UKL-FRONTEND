// src/data/writers.ts
export interface Writer {
    id: string;
    name: string;
    avatarUrl: string;
    bio: string;
    followers: number;
}

export const writers: Writer[] = [
    {
        id: 'w1',
        name: 'Jane Austen',
        avatarUrl: 'https://randomuser.me/api/portraits/women/68.jpg',
        bio: 'English novelist known for her keen observations of early 19th-century British society and memorable characters in novels such as Pride and Prejudice.',
        followers: 10500,
    },
    {
        id: 'w2',
        name: 'Mark Twain',
        avatarUrl: 'https://randomuser.me/api/portraits/men/32.jpg',
        bio: 'American writer and humorist best known for his novels The Adventures of Tom Sawyer and Adventures of Huckleberry Finn.',
        followers: 8200,
    },
    {
        id: 'w3',
        name: 'J.K. Rowling',
        avatarUrl: 'https://randomuser.me/api/portraits/women/12.jpg',
        bio: 'Author of the widely popular Harry Potter series; known for imaginative world-building and storytelling that captivated readers of all ages.',
        followers: 12700,
    },
    // ... tambahkan sesuai data di soal
];