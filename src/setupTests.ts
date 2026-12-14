import '@testing-library/jest-dom/vitest';

import { vi } from 'vitest';

vi.stubGlobal('matchMedia', (media: string) => ({
  media,
  matches: false,
  addListener: vi.fn(),
  removeListener: vi.fn(),
  addEventListener: vi.fn(),
  removeEventListener: vi.fn(),
}));
