export type TrustIcon = 'leaf' | 'ingredient' | 'payment' | 'delivery';

export type TrustMessage = {
  id: string;
  label: string;
  detail?: string;
  icon?: TrustIcon;
};

/**
 * Owner-verified messages only (claims confirmed 2026-12-09).
 * Card payments, including Monri, are deliberately absent: cash on delivery is
 * the only confirmed payment method.
 */
export const verifiedTrustMessages: TrustMessage[] = [
  {
    id: 'domestic-production',
    label: 'Domaća proizvodnja',
    detail: 'Ručno pripremljene granole u malim serijama.',
    icon: 'leaf',
  },
  {
    id: 'natural-ingredients',
    label: 'Prirodni sastojci',
    detail: 'Pažljivo birani sastojci.',
    icon: 'ingredient',
  },
  {
    id: 'payment-cash-on-delivery',
    label: 'Plaćanje pouzećem',
    detail: 'Plaćate kada primite narudžbu.',
    icon: 'payment',
  },
  {
    id: 'delivery-across-bih',
    label: 'Dostava diljem BiH',
    detail: 'Na vašu adresu u cijeloj Bosni i Hercegovini.',
    icon: 'delivery',
  },
];
