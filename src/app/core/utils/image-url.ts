import { env } from '../../../../environments/env';

// product/about images are stored as a file name; seeded data may hold a full url
export const imageUrl = (path?: string | null): string => {
  if (!path) return '';
  return /^https?:\/\//.test(path) ? path : env.staticURL + path;
};
