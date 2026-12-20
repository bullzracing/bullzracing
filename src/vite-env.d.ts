/// <reference types="vite/client" />

import 'react';

declare module 'react' {
  // The generic parameter is required to match React's ImgHTMLAttributes interface.
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  interface ImgHTMLAttributes<T> {
    fetchpriority?: 'high' | 'low' | 'auto';
  }
}
