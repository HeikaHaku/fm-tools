import UserModule from '../user';
import AdminModule from '../admin';
import AuthModule from '../auth';

export * from './module';
const Modules = [UserModule, AdminModule, AuthModule];
export default Modules;

export enum Role {
  Member,
  Staff,
  Admin,
  Root,
}
