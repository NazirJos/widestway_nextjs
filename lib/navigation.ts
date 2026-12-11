export interface NavItem {
  title: string
  endpoint: string
  target?: string
}

export const menu: NavItem[] = [
  { title: 'Home', endpoint: '/' },
  { title: 'About', endpoint: '/about' },
  { title: 'Schools', endpoint: '/schools' },
  { title: 'Orphanage', endpoint: '/orphanage' },
  { title: 'Library', endpoint: '/library' },
  { title: 'Media', endpoint: '/media' },
  { title: 'Contact Us', endpoint: '/contact-us' },
]
