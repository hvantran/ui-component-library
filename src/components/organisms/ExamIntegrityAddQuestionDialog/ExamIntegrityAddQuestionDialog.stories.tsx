import type { Meta, StoryObj } from '@storybook/react';
import { ExamIntegrityAddQuestionDialog } from './ExamIntegrityAddQuestionDialog';

const meta: Meta<typeof ExamIntegrityAddQuestionDialog> = {
  title: 'Organisms/ExamIntegrityAddQuestionDialog',
  component: ExamIntegrityAddQuestionDialog,
  parameters: {
    layout: 'padded',
  },
};

export default meta;
type Story = StoryObj<typeof ExamIntegrityAddQuestionDialog>;

export const Open: Story = {
  args: {
    isOpen: true,
    onClose: () => {},
    onSubmit: () => {},
    isSubmitting: false,
  },
};

export const Matching: Story = {
  args: {
    isOpen: true,
    onClose: () => {},
    onSubmit: () => {},
    initialValues: { type: 'MATCHING_1' },
  },
};

export const EssayWithPictureColoring: Story = {
  args: {
    isOpen: true,
    onClose: () => {},
    onSubmit: () => {},
    initialValues: {
      content: 'Color the picture',
      type: 'ESSAY_LONG',
      imageData: 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Ccircle cx="50" cy="50" r="40" fill="white" stroke="black"/%3E%3C/svg%3E',
    },
  },
};

