// This import makes this file a module, enabling `declare global` augmentation
import { Request } from 'express';

declare global {
  namespace Express {
    interface Request {
      auth?: {
        userId: string;
        sessionId?: string | null;
      };
    }
  }
}
