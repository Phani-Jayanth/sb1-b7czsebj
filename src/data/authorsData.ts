export interface Author {
  id: string;
  name: string;
  category: 'New' | 'Popular';
  books: string[];
  country: string;
}

export const authorsData: Author[] = [
  {
    id: 'author-1',
    name: 'Ayobami Adebayo',
    category: 'New',
    books: ['Stay With Me'],
    country: 'Nigeria'
  },
  {
    id: 'author-2',
    name: 'Sally Rooney',
    category: 'Popular',
    books: ['Normal People', 'Conversations with Friends'],
    country: 'Ireland'
  },
  {
    id: 'author-3',
    name: 'Hernán Díaz',
    category: 'New',
    books: ['Trust'],
    country: 'Argentina'
  },
  {
    id: 'author-4',
    name: 'Elena Ferrante',
    category: 'Popular',
    books: ['My Brilliant Friend'],
    country: 'Italy'
  },
  {
    id: 'author-5',
    name: 'Ocean Vuong',
    category: 'New',
    books: ['On Earth We\'re Briefly Gorgeous'],
    country: 'Vietnam'
  },
  {
    id: 'author-6',
    name: 'Colson Whitehead',
    category: 'Popular',
    books: ['The Underground Railroad'],
    country: 'United States'
  },
  {
    id: 'author-7',
    name: 'Chimamanda Ngozi Adichie',
    category: 'Popular',
    books: ['Half of a Yellow Sun', 'Americanah'],
    country: 'Nigeria'
  },
  {
    id: 'author-8',
    name: 'Ottessa Moshfegh',
    category: 'New',
    books: ['My Education', 'Eileen'],
    country: 'United States'
  }
];