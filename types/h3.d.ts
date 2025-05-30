import 'h3';
import type { UserDocument } from '~~/server/models/User';
import type { UserSession } from '#auth-utils';
import type { Document } from 'mongoose';

declare module 'h3' {
  interface H3EventContext {
    // user?: UserDocument;
    user?: Document<unknown, unknown, UserDocument> & UserDocument;
    session?: UserSession;
    isSelf?: boolean;
  }
}
