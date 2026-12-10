import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { ChevronRight, MoreHorizontal } from 'lucide-react';

import { cn } from '@/lib/utils';

// Breadcrumb navigation building blocks (from shadcn/ui), e.g. "Home > Contact".
// BreadcrumbLink supports `asChild` so a router <Link> can be used inside it.
const Breadcrumb = React.forwardRef<
  HTMLElement,
  React.ComponentPropsWithoutRef<'nav'> & {
    separator?: React.ReactNode;
  }
>(({ ...props }, ref) => <nav ref={ref} aria-label="breadcrumb" {...props} />);
Breadcrumb.displayName = 'Breadcrumb';

interface OLClassNameProps extends React.ComponentPropsWithoutRef<'ol'> {
  className?: string;
}

const BreadcrumbList = React.forwardRef<HTMLOListElement, OLClassNameProps>(
  ({ className, ...props }, ref) => (
    <ol
      ref={ref}
      className={cn(
        'flex flex-wrap items-center gap-1.5 break-words text-sm text-muted-foreground sm:gap-2.5',
        className
      )}
      {...props}
    />
  )
);
BreadcrumbList.displayName = 'BreadcrumbList';

interface LIClassNameProps extends React.ComponentPropsWithoutRef<'li'> {
  className?: string;
}

const BreadcrumbItem = React.forwardRef<HTMLLIElement, LIClassNameProps>(
  ({ className, ...props }, ref) => (
    <li
      ref={ref}
      className={cn('inline-flex items-center gap-1.5', className)}
      {...props}
    />
  )
);
BreadcrumbItem.displayName = 'BreadcrumbItem';

interface AClassNameProps extends React.ComponentPropsWithoutRef<'a'> {
  className?: string;
}

const BreadcrumbLink = React.forwardRef<
  HTMLAnchorElement,
  AClassNameProps & {
    asChild?: boolean;
  }
>(({ asChild, className, ...props }, ref) => {
  const Comp = asChild ? Slot : 'a';

  return (
    <Comp
      ref={ref}
      className={cn('transition-colors hover:text-foreground', className)}
      {...props}
    />
  );
});
BreadcrumbLink.displayName = 'BreadcrumbLink';

interface SpanClassNameProps extends React.ComponentPropsWithoutRef<'span'> {
  className?: string;
}

const BreadcrumbPage = React.forwardRef<HTMLSpanElement, SpanClassNameProps>(
  ({ className, ...props }, ref) => (
    <span
      ref={ref}
      role="link"
      aria-disabled="true"
      aria-current="page"
      className={cn('font-normal text-foreground', className)}
      {...props}
    />
  )
);
BreadcrumbPage.displayName = 'BreadcrumbPage';

interface ReactCompLIClassNameProps extends React.ComponentProps<'li'> {
  className?: string;
}

const BreadcrumbSeparator = ({
  children,
  className,
  ...props
}: ReactCompLIClassNameProps) => (
  <li
    role="presentation"
    aria-hidden="true"
    className={cn('[&>svg]:h-3.5 [&>svg]:w-3.5', className)}
    {...props}
  >
    {children ?? <ChevronRight />}
  </li>
);
BreadcrumbSeparator.displayName = 'BreadcrumbSeparator';

interface ReactCompSpanClassNameProps extends React.ComponentProps<'span'> {
  className?: string;
}

const BreadcrumbEllipsis = ({
  className,
  ...props
}: ReactCompSpanClassNameProps) => (
  <span
    role="presentation"
    aria-hidden="true"
    className={cn('flex h-9 w-9 items-center justify-center', className)}
    {...props}
  >
    <MoreHorizontal className="h-4 w-4" />
    <span className="sr-only">More</span>
  </span>
);
BreadcrumbEllipsis.displayName = 'BreadcrumbElipssis';

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
};
