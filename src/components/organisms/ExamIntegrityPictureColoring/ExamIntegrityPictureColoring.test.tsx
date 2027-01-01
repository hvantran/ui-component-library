// @vitest-environment jsdom
import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup } from '@testing-library/react';
import { ExamIntegrityPictureColoring } from './ExamIntegrityPictureColoring';

class TestPointerEvent extends MouseEvent {
  pointerId = 1;
  pointerType = 'mouse';
}
vi.stubGlobal('PointerEvent', TestPointerEvent);
afterEach(cleanup);

describe('ExamIntegrityPictureColoring', () => {
  it('draws normalized points over the question image and supports undo', () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <ExamIntegrityPictureColoring imageData="image" drawing={{ strokes: [] }} onChange={onChange} />,
    );
    const surface = screen.getByLabelText('Draw on question image');
    vi.spyOn(surface, 'getBoundingClientRect').mockReturnValue({
      left: 10, top: 20, width: 200, height: 100,
      right: 210, bottom: 120, x: 10, y: 20, toJSON: () => ({}),
    });
    surface.setPointerCapture = vi.fn();
    fireEvent.pointerDown(surface, { pointerId: 1, button: 0, clientX: 60, clientY: 45 });
    fireEvent.pointerMove(surface, { pointerId: 1, clientX: 110, clientY: 70 });
    fireEvent.pointerUp(surface, { pointerId: 1, clientX: 110, clientY: 70 });
    expect(onChange).toHaveBeenLastCalledWith({
      strokes: [{ color: '#ef4444', width: 0.01, points: [{ x: 0.25, y: 0.25 }, { x: 0.5, y: 0.5 }] }],
    });
    const drawing = onChange.mock.lastCall?.[0];
    rerender(<ExamIntegrityPictureColoring imageData="image" drawing={drawing} onChange={onChange} />);
    fireEvent.click(screen.getByRole('button', { name: 'Undo' }));
    expect(onChange).toHaveBeenLastCalledWith({ strokes: [] });
  });

  it('shows saved marks without editing controls during review', () => {
    render(
      <ExamIntegrityPictureColoring
        imageData="image"
        drawing={{ strokes: [{ color: '#000000', width: 0.01, points: [{ x: 0.5, y: 0.5 }] }] }}
        readOnly
      />,
    );
    expect(screen.getByAltText('Question')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Undo' })).toBeNull();
    expect(document.querySelector('circle')).toBeTruthy();
  });
});
