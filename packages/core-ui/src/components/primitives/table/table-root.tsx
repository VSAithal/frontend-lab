import { cn } from '@utils/cnHelper'
import * as React from 'react'

export type TableRootProps = React.ComponentPropsWithoutRef<'table'> & {
  containerClassName?: string
  containerStyle?: React.CSSProperties
}

export const TableRoot = React.forwardRef<HTMLTableElement, TableRootProps>(
  ({ className, containerClassName, containerStyle, ...props }, ref) => {
    return (
      <div
        className={cn(
          'ds-relative ds-w-full ds-overflow-auto',
          containerClassName,
        )}
        style={containerStyle}
      >
        <table
          ref={ref}
          {...props}
          className={cn('ds-w-full ds-caption-bottom ds-text-sm', className)}
        />
      </div>
    )
  },
)

TableRoot.displayName = 'TableRoot'
