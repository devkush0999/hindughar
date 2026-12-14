import type { PublicEvent } from '@hg/types';
import { isPublicEvent, validId } from '@hg/validation';

export type ReadEvent = (id: string) => Promise<unknown>;

export function createPublicClient(read: ReadEvent) {
  return {
    async getEvent(id: string): Promise<PublicEvent> {
      if (!validId(id)) throw new Error('INVALID_ID');
      const event = await read(id);
      if (!isPublicEvent(event) || event.publicId !== id) throw new Error('INVALID_EVENT');
      return event;
    }
  };
}

export * from './store';
export * from './transport';
export * from './discovery';
export * from './events';
export * from './library';
export * from './account';
