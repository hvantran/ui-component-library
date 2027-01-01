import type { Meta, StoryObj } from '@storybook/react';
import { ExamIntegrityQuestionBankPreviewModal } from './ExamIntegrityQuestionBankPreviewModal';

const meta: Meta<typeof ExamIntegrityQuestionBankPreviewModal> = {
  title: 'Organisms/ExamIntegrityQuestionBankPreviewModal',
  component: ExamIntegrityQuestionBankPreviewModal,
  parameters: {
    layout: 'padded',
  },
};

export default meta;
type Story = StoryObj<typeof ExamIntegrityQuestionBankPreviewModal>;

export const Open: Story = {
  args: {
    isOpen: true,
    onClose: () => {},
    totalElements: 2,
    questions: [
      {
        id: '1',
        questionNumber: 1,
        questionText: 'What is TypeScript?',
        questionType: 'MCQ',
        options: [
          { key: 'A', text: 'Typed superset of JavaScript' },
          { key: 'B', text: 'A database' },
        ],
      },
    ],
  },
};

export const Matching: Story = {
  args: {
    isOpen: true,
    onClose: () => {},
    questions: [{
      id: 'matching',
      questionText: 'Match the animals',
      questionType: 'MATCHING_1',
      imageData: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="200" height="120"%3E%3Ccircle cx="100" cy="60" r="50" fill="%230284c7"/%3E%3C/svg%3E',
      points: 2,
      matching: {
        leftParts: [{ id: 'l1', text: 'Cat' }],
        rightParts: [{ id: 'r1', text: 'Animal' }],
        correctLinks: [{ leftId: 'l1', rightId: 'r1' }],
      },
    }],
  },
};

