import '#auth-utils';

declare module '#auth-utils' {
  interface User {
    // Add your own fields
    name: string;
    email: string;
    role: RoleType;
    id: string;
  }

  interface UserSession {
    // Add your own fields
    loggedInAt: Date;
    expiresAt: Date;
  }

  // interface SecureSessionData {
  //   // Add your own fields
  // }
}

export {};
