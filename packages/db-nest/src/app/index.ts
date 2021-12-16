export * from './module';
import 'express';

export enum Role {
  Member,
  Staff,
  Admin,
  Root,
}

declare module 'Express' {
  export interface Request {
    user: any;
  }
}
