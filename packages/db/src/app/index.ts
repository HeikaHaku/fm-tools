export * from './module';
import 'express';

/**
 * All possible roles.
 */
export enum Role {
  Member,
  Staff,
  Admin,
  Root,
}
