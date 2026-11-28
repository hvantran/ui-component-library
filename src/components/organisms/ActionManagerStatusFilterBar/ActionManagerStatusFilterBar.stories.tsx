import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ActionManagerStatusFilterBar, ActionStatusFilterValue } from './ActionManagerStatusFilterBar';

const meta: Meta<typeof ActionManagerStatusFilterBar> = {
  title: 'Organisms/ActionManagerStatusFilterBar',
  component: ActionManagerStatusFilterBar,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ActionManagerStatusFilterBar>;

export const Interactive: Story = {
  render: () => {
    const [status, setStatus] = useState<ActionStatusFilterValue>('ALL');
    return (
      <ActionManagerStatusFilterBar
        activeStatus={status}
        onStatusChange={setStatus}
        counts={{ ALL: 12, INITIAL: 2, ACTIVE: 5, PAUSED: 2, ARCHIVED: 2, DELETED: 1 }}
      />
    );
  },
};
