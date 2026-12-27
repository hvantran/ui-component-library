import type { Meta, StoryObj } from '@storybook/react';
import sproutling from '../../../assets/icons/sproutling-stage-1-icon.png?inline';
import thundercat from '../../../assets/icons/thundercat-stage-1-icon.png?inline';
import { ExamIntegrityMatchingPreview } from './ExamIntegrityMatchingPreview';

const meta: Meta<typeof ExamIntegrityMatchingPreview> = {
  title: 'Organisms/ExamIntegrityMatchingPreview',
  component: ExamIntegrityMatchingPreview,
};
export default meta;
type Story = StoryObj<typeof meta>;

const matching = {
  leftParts: [{ id: 'l1', text: 'Cat' }, { id: 'l2', text: 'Rose' }],
  rightParts: [{ id: 'r1', text: 'Animal' }, { id: 'r2', text: 'Plant' }],
  correctLinks: [{ leftId: 'l1', rightId: 'r1' }, { leftId: 'l2', rightId: 'r2' }],
};

const pictureMatching = {
  leftParts: [
    { id: 'l1', text: 'Thunder Cat', imageData: thundercat },
    { id: 'l2', text: 'Sproutling', imageData: sproutling },
  ],
  rightParts: [
    { id: 'r1', text: 'Sproutling', imageData: sproutling },
    { id: 'r2', text: 'Thunder Cat', imageData: thundercat },
  ],
  correctLinks: [{ leftId: 'l1', rightId: 'r2' }, { leftId: 'l2', rightId: 'r1' }],
};

export const Lists: Story = { args: { matching, layout: 'MATCHING_1', points: 2 } };
export const Grids: Story = { args: { matching, layout: 'MATCHING_2', points: 2 } };
export const Bands: Story = { args: { matching, layout: 'MATCHING_3', points: 2 } };
export const Gallery: Story = { args: { matching, layout: 'MATCHING_4', points: 2 } };
export const Mobile: Story = {
  args: { matching, layout: 'MATCHING_1', points: 2 },
  parameters: { viewport: { defaultViewport: 'mobile1' } },
};
export const ListsWithPictures: Story = { args: { matching: pictureMatching, layout: 'MATCHING_1', points: 2 } };
export const GridsWithPictures: Story = { args: { matching: pictureMatching, layout: 'MATCHING_2', points: 2 } };
export const BandsWithPictures: Story = { args: { matching: pictureMatching, layout: 'MATCHING_3', points: 2 } };
export const GalleryWithPictures: Story = { args: { matching: pictureMatching, layout: 'MATCHING_4', points: 2 } };
