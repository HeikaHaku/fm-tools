export * from './module';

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
