import React from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { connectMatchingPart, ExamIntegrityMatchingPreview, scoreMatching } from './ExamIntegrityMatchingPreview';
import * as stories from './ExamIntegrityMatchingPreview.stories';

const matching = {
  leftParts: [{ id: 'l1', text: 'Cat' }, { id: 'l2', text: 'Dog' }],
  rightParts: [{ id: 'r1', text: 'Animal' }, { id: 'r2', text: 'Plant' }],
  correctLinks: [{ leftId: 'l1', rightId: 'r1' }, { leftId: 'l2', rightId: 'r1' }],
};

describe('ExamIntegrityMatchingPreview', () => {
  it('allows shared targets and replaces only the selected left link', () => {
    const first = connectMatchingPart([], 'l1', 'r1');
    const second = connectMatchingPart(first, 'l2', 'r1');
    expect(second).toEqual([{ leftId: 'l1', rightId: 'r1' }, { leftId: 'l2', rightId: 'r1' }]);
    expect(connectMatchingPart(second, 'l1', 'r2'))
      .toEqual([{ leftId: 'l2', rightId: 'r1' }, { leftId: 'l1', rightId: 'r2' }]);
  });

  it('scores correct connections proportionally', () => {
    expect(scoreMatching(matching, [], 4)).toBe(0);
    expect(scoreMatching(matching, [{ leftId: 'l1', rightId: 'r1' }], 4)).toBe(2);
    expect(scoreMatching(matching, matching.correctLinks, 4)).toBe(4);
  });

  it.each(['MATCHING_1', 'MATCHING_2', 'MATCHING_3', 'MATCHING_4'] as const)(
    'renders both sides in %s',
    (layout) => {
      const html = renderToString(<ExamIntegrityMatchingPreview matching={matching} layout={layout} points={4} />);
      expect(html).toContain('Cat');
      expect(html).toContain('Animal');
      expect(html).toContain(`data-matching-layout="${layout}"`);
    },
  );

  it.each([
    ['ListsWithPictures', 'MATCHING_1'],
    ['GridsWithPictures', 'MATCHING_2'],
    ['BandsWithPictures', 'MATCHING_3'],
    ['GalleryWithPictures', 'MATCHING_4'],
  ] as const)('shows selectable images on both sides of %s', (storyName, layout) => {
    const story = Reflect.get(stories, storyName);
    expect(story).toBeDefined();
    const html = renderToString(<ExamIntegrityMatchingPreview {...story.args} />);
    expect(html).toContain(`data-matching-layout="${layout}"`);
    expect(html).toContain('alt="left part 1"');
    expect(html).toContain('alt="right part 1"');
  });
});
