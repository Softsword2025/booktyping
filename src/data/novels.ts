export type Genre = 'Romance' | 'Adventure' | 'Drama' | 'Horror' | 'Sci-Fi';
// import image1 from './image1.jpg';
// import image2 from './image2.jpg';
// import image3 from './image3.jpg';

export interface Novel {
  id: string;
  title: string;
  author: string;
  cover: string;
  description: string;
  content: string;
  genre: Genre;
  year: string;
}

export const novels: Novel[] = [
  {
    id: '1',
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    cover: new URL('./image1.jpg', import.meta.url).href, 
    description: 'A romantic novel of manners that depicts the British gentry of the early 19th century.',
    content: "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife. However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered the rightful property of some one or other of their daughters.",
    genre: 'Romance',
    year: '1813'
  },
  {
    id: '2',
    title: 'the brothers Karmazov',
    author: 'Herman Melville',
    cover: new URL('./image10.jpg', import.meta.url).href,
    description: 'The narrative of Captain Ahab\'s obsessive quest for the white whale, Moby Dick.',
    content: "Call me Ishmael. Some years ago-never mind how long precisely-having little or no money in my purse, and nothing particular to interest me on shore, I thought I would sail about a little and see the watery part of the world. It is a way I have of driving off the spleen and regulating the circulation.",
    genre: 'Adventure',
    year: '1851'
  },
  {
    id: '3',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    cover: new URL('./image9.webp', import.meta.url).href,
    description: 'A portrait of the Jazz Age in all its decadence and excess.',
    content: "In my younger and more vulnerable years my father gave me some advice that I've been turning over in my mind ever since. 'Whenever you feel like criticizing any one,' he told me, 'just remember that all the people in this world haven't had the advantages that you've had.'",
    genre: 'Drama',
    year: '1925'
  },
  {
    id: '4',
    title: 'Frankenstein',
    author: 'Mary Shelley',
    cover: new URL('./image8.webp', import.meta.url).href,
    description: 'The story of a young scientist who creates a sapient creature in an unorthodox scientific experiment.',
    content: "You will rejoice to hear that no disaster has accompanied the commencement of an enterprise which you have regarded with such evil forebodings. I arrived here yesterday, and my first task is to assure my dear sister of my welfare and increasing confidence in the success of my undertaking.",
    genre: 'Horror',
    year: '1818'
  },
  {
    id: '5',
    title: 'The Time Machine',
    author: 'H.G. Wells',
   cover: new URL('./image7.jpg', import.meta.url).href,
    description: 'A post-apocalyptic science fiction novella about a time traveller.',
    content: "The Time Traveller (for so it will be convenient to speak of him) was expounding a recondite matter to us. His grey eyes shone and twinkled, and his usually pale face was flushed and animated. The fire burned brightly, and the soft radiance of the incandescent lights in the lilies of silver caught the bubbles that flashed and passed in our glasses.",
    genre: 'Sci-Fi',
    year: '1895'
  },
  {
    id: '6',
    title: 'Dracula',
    author: 'Bram Stoker',
    cover: new URL('./image6.jpg', import.meta.url).href,
    description: 'The archetypal vampire novel that introduced the character of Count Dracula.',
    content: "3 May. Bistritz.—Left Munich at 8:35 P.M., on 1st May, arriving at Vienna early next morning; should have arrived at 6:46, but train was an hour late. Buda-Pesth seems a wonderful place, from the glimpse which I got of it from the train and the little I could walk through the streets.",
    genre: 'Horror',
    year: '1897'
  }
];
