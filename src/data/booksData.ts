export interface Book {
  id: string;
  title: string;
  author: string;
  country: string;
  year: number;
  rating: number;
  coverUrl: string;
  description: string;
  genres: string[];
}

export const booksData: Record<string, Book[]> = {
  'India': [
    {
      id: 'india-1',
      title: 'The God of Small Things',
      author: 'Arundhati Roy',
      country: 'India',
      year: 1997,
      rating: 5,
      coverUrl: 'https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'A poignant story about the tragic decline of an Indian family whose members suffer the terrible consequences of forbidden love, set against the backdrop of political turbulence in Kerala.',
      genres: ['Literary Fiction', 'Postcolonial Literature', 'Family Saga']
    },
    {
      id: 'india-2',
      title: "Midnight's Children",
      author: 'Salman Rushdie',
      country: 'India',
      year: 1981,
      rating: 5,
      coverUrl: 'https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'The story of Saleem Sinai, born at the stroke of midnight on August 15, 1947, the moment of India\'s independence, whose life becomes mysteriously handcuffed to his nation\'s.',
      genres: ['Magical Realism', 'Historical Fiction', 'Postcolonial Literature']
    },
    {
      id: 'india-3',
      title: 'Train to Pakistan',
      author: 'Khushwant Singh',
      country: 'India',
      year: 1956,
      rating: 4,
      coverUrl: 'https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'A powerful novel about the Partition of India in 1947, focusing on a small village caught in the communal violence that followed independence.',
      genres: ['Historical Fiction', 'Political Fiction', 'Drama']
    }
  ],
  'France': [
    {
      id: 'france-1',
      title: 'Les Misérables',
      author: 'Victor Hugo',
      country: 'France',
      year: 1862,
      rating: 5,
      coverUrl: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'An epic tale of justice, love, and redemption in 19th-century France, following the lives of several characters including the ex-convict Jean Valjean.',
      genres: ['Classic Literature', 'Historical Fiction', 'Social Commentary']
    },
    {
      id: 'france-2',
      title: 'The Little Prince',
      author: 'Antoine de Saint-Exupéry',
      country: 'France',
      year: 1943,
      rating: 5,
      coverUrl: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'A timeless tale about a young prince who travels from planet to planet, learning about love, friendship, and what makes life meaningful.',
      genres: ['Philosophy', 'Children\'s Literature', 'Allegory']
    },
    {
      id: 'france-3',
      title: 'Madame Bovary',
      author: 'Gustave Flaubert',
      country: 'France',
      year: 1857,
      rating: 4,
      coverUrl: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'The story of Emma Bovary, a doctor\'s wife who seeks escape from her mundane provincial life through passionate affairs and reckless spending.',
      genres: ['Classic Literature', 'Realism', 'Tragedy']
    }
  ],
  'Brazil': [
    {
      id: 'brazil-1',
      title: 'The Alchemist',
      author: 'Paulo Coelho',
      country: 'Brazil',
      year: 1988,
      rating: 4,
      coverUrl: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'A mystical story about Santiago, a young Andalusian shepherd who travels from Spain to Egypt in search of a treasure buried near the Pyramids.',
      genres: ['Philosophy', 'Adventure', 'Spirituality']
    },
    {
      id: 'brazil-2',
      title: 'Dona Flor and Her Two Husbands',
      author: 'Jorge Amado',
      country: 'Brazil',
      year: 1966,
      rating: 4,
      coverUrl: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'A magical realist tale about a woman whose first husband returns as a ghost after she remarries, creating a complex love triangle.',
      genres: ['Magical Realism', 'Romance', 'Brazilian Literature']
    },
    {
      id: 'brazil-3',
      title: 'The Hour of the Star',
      author: 'Clarice Lispector',
      country: 'Brazil',
      year: 1977,
      rating: 4,
      coverUrl: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'The story of Macabéa, a poor girl from northeastern Brazil trying to survive in Rio de Janeiro, told with philosophical depth and psychological insight.',
      genres: ['Existential Fiction', 'Psychological Fiction', 'Modernist Literature']
    }
  ],
  'Japan': [
    {
      id: 'japan-1',
      title: 'Norwegian Wood',
      author: 'Haruki Murakami',
      country: 'Japan',
      year: 1987,
      rating: 5,
      coverUrl: 'https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'A melancholic story of love and loss set in 1960s Tokyo, following Toru Watanabe as he navigates relationships with two very different women.',
      genres: ['Contemporary Fiction', 'Romance', 'Coming of Age']
    },
    {
      id: 'japan-2',
      title: 'Snow Country',
      author: 'Yasunari Kawabata',
      country: 'Japan',
      year: 1948,
      rating: 4,
      coverUrl: 'https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'A lyrical tale of a Tokyo businessman\'s affair with a geisha in a remote mountain town, exploring themes of beauty, isolation, and transience.',
      genres: ['Literary Fiction', 'Japanese Literature', 'Romance']
    },
    {
      id: 'japan-3',
      title: 'Out',
      author: 'Natsuo Kirino',
      country: 'Japan',
      year: 1997,
      rating: 4,
      coverUrl: 'https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'A dark thriller about four women working the night shift at a factory who become involved in a murder, exploring themes of alienation and desperation.',
      genres: ['Crime Fiction', 'Thriller', 'Social Commentary']
    }
  ],
  'United Kingdom': [
    {
      id: 'uk-1',
      title: 'Pride and Prejudice',
      author: 'Jane Austen',
      country: 'United Kingdom',
      year: 1813,
      rating: 5,
      coverUrl: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'The romantic story of Elizabeth Bennet and Mr. Darcy, exploring themes of love, class, and social expectations in Regency England.',
      genres: ['Romance', 'Classic Literature', 'Social Commentary']
    },
    {
      id: 'uk-2',
      title: '1984',
      author: 'George Orwell',
      country: 'United Kingdom',
      year: 1949,
      rating: 5,
      coverUrl: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'A dystopian novel about Winston Smith\'s struggle against the totalitarian regime of Big Brother in a surveillance state.',
      genres: ['Dystopian Fiction', 'Political Fiction', 'Science Fiction']
    }
  ],
  'United States': [
    {
      id: 'us-1',
      title: 'To Kill a Mockingbird',
      author: 'Harper Lee',
      country: 'United States',
      year: 1960,
      rating: 5,
      coverUrl: 'https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'A powerful story about racial injustice in the American South, told through the eyes of young Scout Finch.',
      genres: ['Classic Literature', 'Social Commentary', 'Coming of Age']
    },
    {
      id: 'us-2',
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      country: 'United States',
      year: 1925,
      rating: 4,
      coverUrl: 'https://images.pexels.com/photos/1105766/pexels-photo-1105766.jpeg?auto=compress&cs=tinysrgb&w=300',
      description: 'A critique of the American Dream through the story of Jay Gatsby\'s obsessive pursuit of Daisy Buchanan in 1920s New York.',
      genres: ['Classic Literature', 'American Literature', 'Tragedy']
    }
  ]
};

export function getAllBooks(): Book[] {
  return Object.values(booksData).flat();
}