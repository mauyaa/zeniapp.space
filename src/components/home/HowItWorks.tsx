import React from 'react';
import { Section, EyebrowNumbered } from '../ds';

const STEPS = [
  {
    id: '01',
    title: 'Search',
    body: 'Filter by area, KES price, and beds — on a list or the map.',
  },
  {
    id: '02',
    title: 'Check',
    body: 'Open a listing and see what we verified: documents, agent, location.',
  },
  {
    id: '03',
    title: 'Book',
    body: 'Message the agent in-app and pick a viewing slot. You keep your number private.',
  },
  {
    id: '04',
    title: 'Move in',
    body: 'Agree terms with a record of every message and viewing behind you.',
  },
];

export function HowItWorks() {
  return (
    <Section id="how-it-works" tone="bone">
      <EyebrowNumbered index="02">How it works</EyebrowNumbered>
      <h2 className="mt-4">Four steps to your next home</h2>

      <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step) => (
          <li key={step.id}>
            <div className="tabular text-sm font-medium text-[var(--color-accent)]">{step.id}</div>
            <h3 className="mt-3 text-ink">{step.title}</h3>
            <p className="mt-2 text-sm leading-normal text-[var(--color-text-secondary)]">
              {step.body}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
