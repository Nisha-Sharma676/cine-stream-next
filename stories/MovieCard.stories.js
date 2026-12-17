import preview from '../.storybook/preview';
import { MovieCard } from './MovieCard';

const meta = preview.meta({
  title: 'Cine-Stream/MovieCard',
  component: MovieCard,

  parameters: {
    layout: 'centered',
  },

  tags: ['autodocs'],

  argTypes: {
    title: {
      control: 'text',
    },
    year: {
      control: 'text',
    },
    rating: {
      control: 'text',
    },
    genre: {
      control: 'text',
    },
    posterUrl: {
      control: 'text',
    },
    description: {
      control: 'text',
    },
  },
});

export const Default = meta.story({
  args: {
    title: 'Inception',
    year: '2010',
    rating: '8.8',
    genre: 'Sci-Fi',
    description: 'A mind-bending science fiction movie.',
  },
});

export const PopularMovie = meta.story({
  args: {
    title: 'Interstellar',
    year: '2014',
    rating: '8.7',
    genre: 'Adventure',
    description: 'A journey beyond the stars.',
  },
});

export const CustomMovie = meta.story({
  args: {
    title: 'The Dark Knight',
    year: '2008',
    rating: '9.0',
    genre: 'Action',
    description: 'A legendary superhero movie.',
  },
});

export default meta;
