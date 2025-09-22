import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import PlanCard from '../src/components/PlanCard/PlanCard';

describe('PlanCard', () => {
  it('dispara onSelect al hacer click en "Seleccionar Plan"', async () => {
    const onSelect = vi.fn();

    render(
      <PlanCard
        id="1"
        name="Plan en Casa"
        price={39}
        description={['Beneficio A']}
        onSelect={onSelect}
      />
    );

    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: /seleccionar plan/i }));
    expect(onSelect).toHaveBeenCalled();
  });

  it('muestra precio anterior cuando hay descuento', () => {
    render(
      <PlanCard
        id="1"
        name="Plan en Casa"
        price={37.05}
        originalPrice={39}
        description={['Beneficio A']}
        onSelect={() => {}}
      />
    );

    // Busca el texto "antes" o el valor tachado
    expect(screen.getByText(/antes/i)).toBeInTheDocument();
  });
});
