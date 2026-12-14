import type { operations } from './schema';
export type { operations, paths, components } from './schema';
export { routes } from './routes';

export type Operation = keyof operations;
export type Result<K extends Operation> = operations[K]['responses'][200]['content']['application/json'];
export type Body<K extends Operation> = operations[K] extends {
  requestBody: { content: { 'application/json': infer B } }
} ? B : never;
export type Query<K extends Operation> = NonNullable<operations[K]['parameters']['query']>;
export type Path<K extends Operation> = NonNullable<operations[K]['parameters']['path']>;
export type PublicEvent = Readonly<Result<'getEvent'>>;
export type Temple = Result<'getTemple'>;
