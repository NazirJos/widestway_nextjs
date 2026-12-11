export interface Book {
  id: number
  title: string
  author: string
  cover: string
  book: string
}

export const books: Book[] = [
  {
    id: 1,
    title: 'The Numerical Miracles of The Holy Quran',
    author: 'Abu Hafs - Abubakar Musa Muhammad',
    cover: '/assets/The_Numerical_Miracles_of_the_Holy_Quran_Cover.jpg',
    book: '/books/The_Numerical_Miracles_of_the_Holy_Quran.pdf',
  },
  {
    id: 2,
    title: 'The Essence, The Presence and The Unity of Allah',
    author: 'Abu Hafs - Abubakar Musa Muhammad',
    cover: '/assets/the_essence_the_presence_and_the_unity_of_allah.jpg',
    book: '/books/The_Essence_The_Presence_and_The_Unity_of_Allah.pdf',
  },
  {
    id: 3,
    title: 'The Original Names of The Creator Used in The Bible and The Quran',
    author: 'Abu Hafs - Abubakar Musa Muhammad',
    cover: '/assets/the_original_names_of_the_creator_used_in_the_bible_and_the_quran.jpg',
    book: '/books/the_original_names_of_the_creator_used_in_the_bible_and_the_quran.pdf',
  },
]
