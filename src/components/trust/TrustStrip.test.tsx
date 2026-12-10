import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { TrustMessage } from '../../content/trustMessages';
import { TrustStrip } from './TrustStrip';

describe('TrustStrip', () => {
  it('renders only the messages it is given', () => {
    const messages: TrustMessage[] = [
      { id: 'payment-cash-on-delivery', label: 'Plaćanje pouzećem' },
    ];

    render(<TrustStrip messages={messages} />);

    expect(screen.getByText('Plaćanje pouzećem')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem')).toHaveLength(1);
  });

  it('renders nothing when the verified list is empty', () => {
    const { container } = render(<TrustStrip messages={[]} />);

    expect(container).toBeEmptyDOMElement();
  });

  it('renders the shipped verified list without card-payment claims', () => {
    render(<TrustStrip />);

    for (const label of [
      'Domaća proizvodnja',
      'Prirodni sastojci',
      'Plaćanje pouzećem',
      'Dostava diljem BiH',
    ]) {
      expect(screen.getByText(label)).toBeInTheDocument();
    }

    expect(screen.queryByText(/kartic|card|monri/i)).toBeNull();
  });
});
