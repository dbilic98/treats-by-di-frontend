import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { QuantityStepper } from './QuantityStepper';

describe('QuantityStepper', () => {
  it('shows the current quantity in a labelled group', () => {
    render(<QuantityStepper value={2} onChange={() => {}} label="Granola" />);

    expect(screen.getByRole('group', { name: 'Količina za Granola' })).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
  });

  it('increases and decreases within the supported range', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(<QuantityStepper value={2} onChange={onChange} label="Granola" />);

    await user.click(screen.getByRole('button', { name: 'Povećaj količinu za Granola' }));
    expect(onChange).toHaveBeenLastCalledWith(3);

    await user.click(screen.getByRole('button', { name: 'Smanji količinu za Granola' }));
    expect(onChange).toHaveBeenLastCalledWith(1);
  });

  it('disables the controls at the bounds', () => {
    const { rerender } = render(
      <QuantityStepper value={1} onChange={() => {}} label="Granola" />,
    );

    expect(screen.getByRole('button', { name: 'Smanji količinu za Granola' })).toBeDisabled();
    expect(
      screen.getByRole('button', { name: 'Povećaj količinu za Granola' }),
    ).toBeEnabled();

    rerender(<QuantityStepper value={99} onChange={() => {}} label="Granola" />);

    expect(
      screen.getByRole('button', { name: 'Povećaj količinu za Granola' }),
    ).toBeDisabled();
  });

  it('allows reaching zero when asked, for removing a cart line', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();

    render(<QuantityStepper value={1} min={0} onChange={onChange} label="Granola" />);

    await user.click(screen.getByRole('button', { name: 'Smanji količinu za Granola' }));

    expect(onChange).toHaveBeenCalledWith(0);
  });
});
