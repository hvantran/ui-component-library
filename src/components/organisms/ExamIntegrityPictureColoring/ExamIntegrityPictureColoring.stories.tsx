import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import type { PictureDrawing } from '../../../types/examIntegrity';
import { ExamIntegrityPictureColoring } from './ExamIntegrityPictureColoring';

const imageData = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="480" height="240"%3E%3Crect width="480" height="240" fill="white"/%3E%3Ccircle cx="240" cy="120" r="95" fill="none" stroke="black" stroke-width="3"/%3E%3C/svg%3E';

const meta: Meta<typeof ExamIntegrityPictureColoring> = {
  title: 'Organisms/ExamIntegrityPictureColoring',
  component: ExamIntegrityPictureColoring,
};
export default meta;
type Story = StoryObj<typeof ExamIntegrityPictureColoring>;

export const Interactive: Story = {
  render: () => {
    const [drawing, setDrawing] = useState<PictureDrawing>({ strokes: [] });
    return <ExamIntegrityPictureColoring imageData={imageData} drawing={drawing} onChange={setDrawing} />;
  },
};

export const Submitted: Story = {
  args: {
    imageData,
    readOnly: true,
    drawing: { strokes: [{ color: '#2563eb', width: 0.01, points: [{ x: 0.3, y: 0.5 }, { x: 0.7, y: 0.5 }] }] },
  },
};
