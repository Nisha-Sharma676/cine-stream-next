import preview from '../.storybook/preview';
import { fn } from 'storybook/test';

import { Button } from './Button';

const meta = preview.meta({
  title: 'Cine-Stream/Button',
  component: Button,

  parameters: {
    layout: 'centered',
  },

  tags: ['autodocs'],

  argTypes: {
    primary: {
      control: 'boolean',
      description: 'Switch between primary and secondary styles',
    },
    backgroundColor: {
      control: 'color',
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    label: {
      control: 'text',
    },
    disabled: {
      control: 'boolean',
    },
  },

  args: {
    onClick: fn(),
  },
});

export const Primary = meta.story({
  args: {
    primary: true,
    label: 'Watch Now',
  },
});

export const Secondary = meta.story({
  args: {
    primary: false,
    label: 'Add to Favorites',
  },
});

export const Disabled = meta.story({
  args: {
    primary: true,
    label: 'Unavailable',
    disabled: true,
  },
});

export default meta;
