import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { ImageViewer } from './ImageViewer';

const image = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500"><rect width="800" height="500" fill="#e0f2fe"/><circle cx="400" cy="250" r="160" fill="#0284c7"/></svg>',
)}`;

const meta: Meta<typeof ImageViewer> = {
  title: 'Molecules/ImageViewer',
  component: ImageViewer,
  parameters: { layout: 'centered' },
  args: {
    src: image,
    alt: 'Blue circle',
    className: 'max-h-48 max-w-full rounded object-contain',
  },
};

export default meta;
type Story = StoryObj<typeof ImageViewer>;

export const Default: Story = {
  render: (args) => <ImageViewer {...args} />,
};

export const Portrait: Story = {
  args: {
    src: `data:image/svg+xml,${encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="700"><rect width="300" height="700" fill="#dcfce7"/><rect x="50" y="100" width="200" height="500" fill="#16a34a"/></svg>',
    )}`,
    alt: 'Tall green rectangle',
  },
};

export const WideLandscape: Story = {
  args: {
    src: `data:image/svg+xml,${encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="250"><rect width="1000" height="250" fill="#fef3c7"/><rect x="100" y="50" width="800" height="150" fill="#d97706"/></svg>',
    )}`,
    alt: 'Wide orange rectangle',
  },
};

export const LargeImage: Story = {
  args: {
    src: `data:image/svg+xml,${encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="2400" height="1600"><rect width="2400" height="1600" fill="#fce7f3"/><circle cx="1200" cy="800" r="600" fill="#db2777"/></svg>',
    )}`,
    alt: 'Large pink circle',
  },
};

export const SmallImage: Story = {
  args: {
    src: `data:image/svg+xml,${encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="60"><rect width="100" height="60" fill="#e0f2fe"/><circle cx="50" cy="30" r="20" fill="#0284c7"/></svg>',
    )}`,
  },
  play: async ({ canvasElement }) => {
    const trigger = canvasElement.querySelector('button');
    if (!trigger) throw new Error('Image preview trigger is missing');
    trigger.click();

    const image = canvasElement.querySelector('dialog img');
    if (!(image instanceof HTMLImageElement)) throw new Error('Preview image is missing');
    await image.decode();

    const bounds = image.getBoundingClientRect();
    const actualScale = Math.min(bounds.width / image.naturalWidth, bounds.height / image.naturalHeight);
    const expectedScale = Math.min(
      (Math.min(window.innerWidth * 0.9, 1024) - 32) / image.naturalWidth,
      (window.innerHeight * 0.8) / image.naturalHeight,
    );
    if (getComputedStyle(image).objectFit !== 'contain' || actualScale < expectedScale * 0.95) {
      throw new Error('Small image does not fill the available preview area');
    }
  },
};
