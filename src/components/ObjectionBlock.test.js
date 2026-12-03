import { render, screen } from '@testing-library/react';
import React from 'react';
import ObjectionBlock from './ObjectionBlock';
import { NO_OBJECTION_LINE, OBJECTIONS } from '../data/minds/objections';

test('renders the critic, the objection, the reply and a source link', () => {
  const [positionId, objection] = Object.entries(OBJECTIONS)[0];
  render(<ObjectionBlock positionId={positionId} />);

  expect(screen.getByText(new RegExp(objection.by))).toBeInTheDocument();
  expect(screen.getByText(objection.statement)).toBeInTheDocument();
  expect(screen.getByText(objection.reply, { exact: false })).toBeInTheDocument();

  const link = screen.getByRole('link', { name: objection.source.label });
  expect(link).toHaveAttribute('href', objection.source.url);
  expect(link).toHaveAttribute('rel', expect.stringContaining('noopener'));
});

test('says a position has no recorded objection instead of inventing one', () => {
  render(<ObjectionBlock positionId="a-position-with-no-objection-recorded" />);
  expect(screen.getByText(NO_OBJECTION_LINE)).toBeInTheDocument();
  expect(screen.queryByRole('link')).toBeNull();
});

test('the block is labelled for a screen reader by the critic', () => {
  const [positionId, objection] = Object.entries(OBJECTIONS)[0];
  render(<ObjectionBlock positionId={positionId} />);
  expect(screen.getByLabelText(`Objection from ${objection.by}`)).toBeInTheDocument();
});
