import { describe, it, expect, vi, beforeEach } from 'vitest';
import staffOnly from '~/middleware/staff-only.global';
import { mockNuxtImport } from '@nuxt/test-utils/runtime';

const { useUserSessionMock, mockNavigateTo } = vi.hoisted(() => {
  return {
    mockNavigateTo: vi.fn(),
    useUserSessionMock: vi.fn(() => ({
      user: {
        value: null as unknown,
      },
    })),
  };
});

mockNuxtImport('navigateTo', () => mockNavigateTo);

mockNuxtImport('useUserSession', () => useUserSessionMock);

describe('Staff Only Middleware', () => {
  beforeEach(() => {
    mockNavigateTo.mockClear();
    useUserSessionMock.mockClear();
  });

  it('should redirect to login if user is not logged in', () => {
    const to = { meta: { role: 'Staff' } } as never;

    staffOnly(to, null as never);

    expect(mockNavigateTo).toHaveBeenCalledWith('/login', {
      redirectCode: 302,
    });
  });

  it('should redirect to home if user is a member', () => {
    const to = { meta: { role: 'Staff' } } as never;

    useUserSessionMock.mockImplementation(() => ({
      user: {
        value: { role: 'Member' },
      },
    }));

    staffOnly(to, null as never);

    expect(mockNavigateTo).toHaveBeenCalledWith('/', {
      redirectCode: 302,
    });
  });

  it('should not redirect if user is staff', () => {
    const to = { meta: { role: 'Staff' } } as never;

    useUserSessionMock.mockImplementation(() => ({
      user: {
        value: { role: 'Staff' },
      },
    }));

    staffOnly(to, null as never);

    expect(mockNavigateTo).not.toHaveBeenCalled();
  });
});
