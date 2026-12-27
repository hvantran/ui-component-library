import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ExamIntegrityMatchingEditor } from './ExamIntegrityMatchingEditor';
import type { MatchingQuestion } from '../../../types/examIntegrity';

const meta: Meta<typeof ExamIntegrityMatchingEditor> = {
  title: 'Organisms/ExamIntegrityMatchingEditor',
  component: ExamIntegrityMatchingEditor,
};
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    value: {
      leftParts: [{ id: 'l1', text: 'Cat' }, { id: 'l2', text: 'Rose' }],
      rightParts: [{ id: 'r1', text: 'Animal' }, { id: 'r2', text: 'Plant' }],
      correctLinks: [{ leftId: 'l1', rightId: 'r1' }],
    },
    onChange: () => {},
  },
  render: function EditorStory(args) {
    const [value, setValue] = useState<MatchingQuestion | null | undefined>(args.value);
    return <ExamIntegrityMatchingEditor {...args} value={value} onChange={setValue} />;
  },
};

export const Empty: Story = {
  args: { value: { leftParts: [], rightParts: [], correctLinks: [] }, onChange: () => {} },
  render: Default.render,
};
