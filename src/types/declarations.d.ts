/**
 * Type declarations for modules without built-in types
 */

declare module 'react-dom/client' {
  import { Container } from 'react-dom';

  export interface Root {
    render(children: React.ReactNode): void;
    unmount(): void;
  }

  export function createRoot(container: Element | DocumentFragment): Root;
  export function hydrateRoot(container: Element | DocumentFragment, children: React.ReactNode): Root;
}

declare module 'react-responsive-masonry' {
  import * as React from 'react';

  export interface MasonryProps {
    columnsCount?: number;
    gutter?: string;
    className?: string;
    children?: React.ReactNode;
  }

  export interface ResponsiveMasonryProps {
    columnsCountBreakPoints?: Record<number, number>;
    className?: string;
    children?: React.ReactNode;
  }

  export const Masonry: React.FC<MasonryProps>;
  export const ResponsiveMasonry: React.FC<ResponsiveMasonryProps>;
  export default Masonry;
}
