import * as React from 'react'

import { cn } from '@frontend/lib/utils'

function Card({
  class,
  size = 'default',
  ...props
}: React.ComponentProps<'div'> & { size?: 'default' | 'sm' }) {
  return (
    <div
      data-slot="card"
      data-size={size}
      class={cn(
        'ring-foreground/10 bg-card text-card-foreground group/card flex flex-col gap-4 overflow-hidden rounded-xl py-4 text-sm ring-1 has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:gap-3 data-[size=sm]:py-3 data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl',
        class
      )}
      {...props}
    />
  )
}

function CardHeader({ class, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-header"
      class={cn(
        'group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-xl px-4 group-data-[size=sm]/card:px-3 has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-4 group-data-[size=sm]/card:[.border-b]:pb-3',
        class
      )}
      {...props}
    />
  )
}

function CardTitle({ class, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-title"
      class={cn(
        'text-base leading-snug font-medium group-data-[size=sm]/card:text-sm',
        class
      )}
      {...props}
    />
  )
}

function CardDescription({ class, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-description"
      class={cn('text-muted-foreground text-sm', class)}
      {...props}
    />
  )
}

function CardAction({ class, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-action"
      class={cn('col-start-2 row-span-2 row-start-1 self-start justify-self-end', class)}
      {...props}
    />
  )
}

function CardContent({ class, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-content"
      class={cn('px-4 group-data-[size=sm]/card:px-3', class)}
      {...props}
    />
  )
}

function CardFooter({ class, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="card-footer"
      class={cn(
        'bg-muted/50 flex items-center rounded-b-xl border-t p-4 group-data-[size=sm]/card:p-3',
        class
      )}
      {...props}
    />
  )
}

export { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle }
