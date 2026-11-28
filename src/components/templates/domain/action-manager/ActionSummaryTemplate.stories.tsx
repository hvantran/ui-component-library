import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ActionSummaryTemplate } from './ActionSummaryTemplate';

const meta: Meta<typeof ActionSummaryTemplate> = {
  title: 'Templates/ActionSummaryTemplate',
  component: ActionSummaryTemplate,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
};

export default meta;
type Story = StoryObj<typeof ActionSummaryTemplate>;

const sampleColumns = [
  { id: 'todo', title: 'To Do', cardIds: ['1'] },
  { id: 'in_progress', title: 'In Progress', cardIds: ['2'] },
  { id: 'done', title: 'Done', cardIds: ['3'] },
];

const sampleCards: Record<string, { id: string; title: string; subtitle?: string; status?: string }> = {
  '1': { id: '1', title: 'Run database migration', subtitle: 'Ops Team', status: 'TODO' },
  '2': { id: '2', title: 'Sync product inventory', subtitle: 'Poller Service', status: 'IN_PROGRESS' },
  '3': { id: '3', title: 'Backup cluster volumes', subtitle: 'Infra', status: 'DONE' },
};

export const BoardMode: Story = {
  render: () => (
    <ActionSummaryTemplate
      breadcrumbs={[{ label: 'Home', href: '#' }, { label: 'Action Board' }]}
      defaultViewMode="board"
      boardProps={{
        columns: sampleColumns,
        cards: sampleCards,
        onCardClick: () => {},
      }}
      tableProps={{
        name: 'Actions',
        columns: [
          { id: 'id', label: 'Action ID', isSortable: true },
          { id: 'title', label: 'Title' },
          { id: 'status', label: 'Status' },
        ],
        keyColumn: 'id',
        pagingResult: {
          totalElements: 3,
          content: Object.values(sampleCards),
        },
        pagingOptions: {
          pageIndex: 0,
          pageSize: 10,
          orderBy: 'id',
          searchText: '',
          rowsPerPageOptions: [10, 20, 50],
          onPageChange: () => {},
        },
      }}
    />
  ),
};

export const WorkspaceAndGridMode: Story = {
  render: () => (
    <ActionSummaryTemplate
      pageTitle="Action Status Monitor"
      breadcrumbs={[{ label: 'Actions', href: '#' }, { label: 'Summary' }]}
      defaultViewMode="workspace"
      statusFilterBarProps={{
        activeStatus: 'ALL',
        onStatusChange: () => {},
        counts: { ALL: 2, INITIAL: 0, ACTIVE: 1, PAUSED: 1, ARCHIVED: 0, DELETED: 0 },
      }}
      workspaceProps={{
        actions: [
          {
            hash: 'e94c8b2a',
            name: 'Lazada Price Poller',
            status: 'ACTIVE',
            numberOfJobs: 142,
            numberOfSuccessJobs: 139,
            numberOfFailureJobs: 3,
            numberOfPendingJobs: 0,
            numberOfScheduleJobs: 1,
          },
          {
            hash: 'c882a10f',
            name: 'Tiki Review Harvester',
            status: 'PAUSED',
            numberOfJobs: 31,
            numberOfSuccessJobs: 31,
            numberOfFailureJobs: 0,
            numberOfPendingJobs: 0,
            numberOfScheduleJobs: 0,
          },
        ],
        selectedHash: 'e94c8b2a',
        onSelectAction: () => {},
      }}
      gridProps={{
        actions: [
          {
            hash: 'e94c8b2a',
            name: 'Lazada Price Poller',
            status: 'ACTIVE',
            numberOfJobs: 142,
            numberOfSuccessJobs: 139,
            numberOfFailureJobs: 3,
            numberOfPendingJobs: 0,
            numberOfScheduleJobs: 1,
          },
        ],
        totalCount: 1,
      }}
      tableProps={{
        name: 'Actions',
        columns: [
          { id: 'id', label: 'Action ID', isSortable: true },
          { id: 'title', label: 'Title' },
          { id: 'status', label: 'Status' },
        ],
        keyColumn: 'id',
        pagingResult: {
          totalElements: 0,
          content: [],
        },
        pagingOptions: {
          pageIndex: 0,
          pageSize: 10,
          orderBy: 'id',
          searchText: '',
          rowsPerPageOptions: [10, 20, 50],
          onPageChange: () => {},
        },
      }}
    />
  ),
};

export const ListMode: Story = {
  render: () => (
    <ActionSummaryTemplate
      breadcrumbs={[{ label: 'Home', href: '#' }, { label: 'Action List' }]}
      defaultViewMode="list"
      boardProps={{
        columns: sampleColumns,
        cards: sampleCards,
      }}
      tableProps={{
        name: 'Actions',
        columns: [
          { id: 'id', label: 'Action ID', isSortable: true },
          { id: 'title', label: 'Title' },
          { id: 'status', label: 'Status' },
        ],
        keyColumn: 'id',
        pagingResult: {
          totalElements: 3,
          content: Object.values(sampleCards),
        },
        pagingOptions: {
          pageIndex: 0,
          pageSize: 10,
          orderBy: 'id',
          searchText: '',
          rowsPerPageOptions: [10, 20, 50],
          onPageChange: () => {},
        },
      }}
    />
  ),
};

export const WorkspaceAndGridMode: Story = {
  render: () => (
    <ActionSummaryTemplate
      pageTitle="Action Status Monitor"
      breadcrumbs={[{ label: 'Actions', href: '#' }, { label: 'Summary' }]}
      defaultViewMode="workspace"
      statusFilterBarProps={{
        activeStatus: 'ALL',
        onStatusChange: () => {},
        counts: { ALL: 2, INITIAL: 0, ACTIVE: 1, PAUSED: 1, ARCHIVED: 0, DELETED: 0 },
      }}
      workspaceProps={{
        actions: [
          {
            hash: 'e94c8b2a',
            name: 'Lazada Price Poller',
            status: 'ACTIVE',
            numberOfJobs: 142,
            numberOfSuccessJobs: 139,
            numberOfFailureJobs: 3,
            numberOfPendingJobs: 0,
            numberOfScheduleJobs: 1,
          },
          {
            hash: 'c882a10f',
            name: 'Tiki Review Harvester',
            status: 'PAUSED',
            numberOfJobs: 31,
            numberOfSuccessJobs: 31,
            numberOfFailureJobs: 0,
            numberOfPendingJobs: 0,
            numberOfScheduleJobs: 0,
          },
        ],
        selectedHash: 'e94c8b2a',
        onSelectAction: () => {},
      }}
      gridProps={{
        actions: [
          {
            hash: 'e94c8b2a',
            name: 'Lazada Price Poller',
            status: 'ACTIVE',
            numberOfJobs: 142,
            numberOfSuccessJobs: 139,
            numberOfFailureJobs: 3,
            numberOfPendingJobs: 0,
            numberOfScheduleJobs: 1,
          },
        ],
        totalCount: 1,
      }}
      tableProps={{
        name: 'Actions',
        columns: [
          { id: 'id', label: 'Action ID', isSortable: true },
          { id: 'title', label: 'Title' },
          { id: 'status', label: 'Status' },
        ],
        keyColumn: 'id',
        pagingResult: {
          totalElements: 0,
          content: [],
        },
        pagingOptions: {
          pageIndex: 0,
          pageSize: 10,
          orderBy: 'id',
          searchText: '',
          rowsPerPageOptions: [10, 20, 50],
          onPageChange: () => {},
        },
      }}
    />
  ),
};
