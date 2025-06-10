import { describe, it, expect, vi, beforeEach } from 'vitest';
import redirectMe from '~/middleware/redirect-me';
import { mockNuxtImport } from '@nuxt/test-utils/runtime';

const { useUserSessionMock, mockNavigateTo } = vi.hoisted(() => {
  return {
    mockNavigateTo: vi.fn(),
    useUserSessionMock: vi.fn(() => ({
      loggedIn: { value: false },
      user: {
        value: null as unknown,
      },
    })),
  };
});

mockNuxtImport('navigateTo', () => mockNavigateTo);

mockNuxtImport('useUserSession', () => useUserSessionMock);

describe('Redirect Me Profile Middleware', () => {
  beforeEach(() => {
    mockNavigateTo.mockClear();
    useUserSessionMock.mockClear();
  });

  it('should redirect to login if user is not logged in', () => {
    redirectMe(null as never, null as never);

    expect(mockNavigateTo).toHaveBeenCalledWith('/login', {
      redirectCode: 302,
    });
  });

  it('should redirect to own profile if user is a member', () => {
    useUserSessionMock.mockImplementation(() => ({
      loggedIn: { value: true },
      user: {
        value: { name: 'Test', role: 'Member' },
      },
    }));

    redirectMe(null as never, null as never);

    expect(mockNavigateTo).toHaveBeenCalledWith(`/profile/Test`, {
      redirectCode: 302,
    });
  });

  it('should redirect to login if no user loaded yet', () => {
    // I don't know if this is ever possible, but let's handle it regardless
    useUserSessionMock.mockImplementation(() => ({
      loggedIn: { value: true },
      user: {
        value: null,
      },
    }));

    redirectMe(null as never, null as never);
    expect(mockNavigateTo).toHaveBeenCalledWith('/login', {
      redirectCode: 302,
    });
  });
});
