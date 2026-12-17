import preview from '../.storybook/preview';
import { fn } from 'storybook/test';

import { Input } from './Input';

const meta = preview.meta({
  title: 'Cine-Stream/Input',
  component: Input,

  parameters: {
    layout: 'centered',
  },

  tags: ['autodocs'],

  argTypes: {
    label: {
      control: 'text',
    },
    placeholder: {
      control: 'text',
    },
    type: {
      control: 'select',
      options: ['text', 'email', 'password'],
    },
    disabled: {
      control: 'boolean',
    },
    error: {
      control: 'boolean',
    },
  },

  args: {
    onChange: fn(),
  },
});

export const Default = meta.story({
  args: {
    label: 'Email Address',
    placeholder: 'Enter your email',
    type: 'email',
  },
});

export const Disabled = meta.story({
  args: {
    label: 'Email Address',
    placeholder: 'Input disabled',
    disabled: true,
  },
});

export const Error = meta.story({
  args: {
    label: 'Email Address',
    placeholder: 'Enter your email',
    error: true,
  },
});

export default meta;
