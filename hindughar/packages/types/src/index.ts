// Public event fields consumed by the Phase 6.1 preview.
export interface PublicEvent {
  readonly publicId: string;
  readonly templeId: string;
  readonly templeName: string;
  readonly title: string;
  readonly venue: string;
  readonly version: number;
  readonly state: 'confirmed' | 'changed' | 'cancelled';
  readonly source: string;
  readonly category: string;
  readonly confirmedAt: string;
  readonly localDay: string;
  readonly startsAt?: string;
  readonly previousStart?: string;
  readonly reason?: string;
  readonly shareUrl: string;
}
