import * as React from 'react'
import { cn } from '@/lib/utils'

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'accent' | 'muted'
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium tracking-wide',
        variant === 'default' && 'border border-border-strong text-muted',
        variant === 'accent' && 'bg-accent/10 text-accent border border-accent/20',
        variant === 'muted' && 'bg-elevated text-muted',
        className
      )}
      {...props}
    />
  )
}
