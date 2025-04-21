import '#auth-utils';
import 'luxon';
// import type {
//   WebAuthnCredential as BaseWebAuthnCredential,
//   WebAuthnUser as BaseWebAuthnUser,
// } from '#auth-utils';

declare module '#auth-utils' {
  interface User {
    // Add your own fields
    username: string;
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

// declare global {
//   type WebAuthnCredential = BaseWebAuthnCredential;
//   type WebAuthnUser = BaseWebAuthnUser;
// }

export {};
