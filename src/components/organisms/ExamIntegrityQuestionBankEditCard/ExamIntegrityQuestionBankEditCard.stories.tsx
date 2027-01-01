import type { Meta, StoryObj } from '@storybook/react';
import { ExamIntegrityQuestionBankEditCard } from './ExamIntegrityQuestionBankEditCard';

const meta: Meta<typeof ExamIntegrityQuestionBankEditCard> = {
  title: 'Organisms/ExamIntegrityQuestionBankEditCard',
  component: ExamIntegrityQuestionBankEditCard,
  parameters: {
    layout: 'padded',
  },
};

export default meta;
type Story = StoryObj<typeof ExamIntegrityQuestionBankEditCard>;

export const Default: Story = {
  args: {
    initialValues: {
      content: 'What is the purpose of React keys?',
      type: 'MCQ',
      difficulty: 'Medium',
      options: ['Identify unique items', 'Performance only', 'Styling hooks', 'Routing'],
      optionImages: [undefined, undefined, undefined, undefined],
      correctAnswer: 'A',
      points: 1,
      tags: 'React, Virtual DOM',
    },
    onSave: () => {},
    onCancel: () => {},
    isSaving: false,
  },
};

export const Matching: Story = {
  args: {
    ...Default.args,
    initialValues: {
      content: 'Match the animals',
      type: 'MATCHING_1',
      difficulty: 'Medium',
      options: [],
      optionImages: [],
      correctAnswer: '',
      points: 2,
      tags: '',
      matching: {
        leftParts: [{ id: 'l1', text: 'Cat' }],
        rightParts: [{ id: 'r1', text: 'Animal' }],
        correctLinks: [{ leftId: 'l1', rightId: 'r1' }],
      },
    },
  },
};

export const EssayWithPictureColoring: Story = {
  args: {
    ...Default.args,
    initialValues: {
      content: 'Color the picture',
      type: 'ESSAY_SHORT',
      difficulty: 'Medium',
      options: [],
      optionImages: [],
      correctAnswer: '',
      points: 2,
      tags: '',
      imageData: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Ccircle cx="50" cy="50" r="40" fill="white" stroke="black"/%3E%3C/svg%3E',
      coloringEnabled: true,
    },
  },
};

