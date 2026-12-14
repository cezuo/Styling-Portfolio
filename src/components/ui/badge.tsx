import * as React from 'react'

import { cn } from '../../lib/utils'

function Badge({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'inline-flex w-fit items-center rounded-full border border-current/20 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.22em]',
        className,
      )}
      {...props}
    />
  )
}

export { Badge }
