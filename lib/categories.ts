export interface Category {
  id: number
  img: string
  title: string
  desc: string
  link: string
}

export const category: Category[] = [
  {
    id: 1,
    img: '/assets/school.png',
    title: 'Schools',
    desc: 'Learn more about schools which are under widestway organization',
    link: '/schools',
  },
  {
    id: 2,
    img: '/assets/library.png',
    title: 'Library',
    desc: 'Get access to our immense library of books, journals, and articles',
    link: '/library',
  },
  {
    id: 3,
    img: '/assets/media.png',
    title: 'Media',
    desc: 'Listen, watch and download media audio and video from our repository',
    link: '/media',
  },
]
