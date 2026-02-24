import { cn } from '@/lib/utils'
import { type ComponentProps, mergeProps, splitProps } from 'solid-js'

function Card(props: ComponentProps<'div'> & { size?: 'default' | 'sm' }) {
  const merged = mergeProps({ size: 'default' } as const, props)
  const [prop, rest] = splitProps(merged, ['size', 'class'])

  return (
    <div
      data-slot="card"
      data-size={prop.size}
      class={cn(
        'ring-foreground/10 bg-card text-card-foreground group/card flex flex-col gap-4 overflow-hidden rounded-xl py-4 text-sm ring-1 has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:gap-3 data-[size=sm]:py-3 data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl',
        prop.class
      )}
      {...rest}
    />
  )
}

function CardHeader(props: ComponentProps<'div'>) {
  const [prop, rest] = splitProps(props, ['class'])

  return (
    <div
      data-slot="card-header"
      class={cn(
        'group/card-header @container/card-header grid auto-rows-min items-start gap-1 rounded-t-xl px-4 group-data-[size=sm]/card:px-3 has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] [.border-b]:pb-4 group-data-[size=sm]/card:[.border-b]:pb-3',
        prop.class
      )}
      {...rest}
    />
  )
}

function CardTitle(props: ComponentProps<'div'>) {
  const [prop, rest] = splitProps(props, ['class'])

  return (
    <div
      data-slot="card-title"
      class={cn('text-base leading-snug font-medium group-data-[size=sm]/card:text-sm', prop.class)}
      {...rest}
    />
  )
}

function CardDescription(props: ComponentProps<'div'>) {
  const [prop, rest] = splitProps(props, ['class'])

  return (
    <div
      data-slot="card-description"
      class={cn('text-muted-foreground text-sm', prop.class)}
      {...rest}
    />
  )
}

function CardAction(props: ComponentProps<'div'>) {
  const [prop, rest] = splitProps(props, ['class'])

  return (
    <div
      data-slot="card-action"
      class={cn('col-start-2 row-span-2 row-start-1 self-start justify-self-end', prop.class)}
      {...rest}
    />
  )
}

function CardContent(props: ComponentProps<'div'>) {
  const [prop, rest] = splitProps(props, ['class'])

  return (
    <div
      data-slot="card-content"
      class={cn('px-4 group-data-[size=sm]/card:px-3', prop.class)}
      {...rest}
    />
  )
}

function CardFooter(props: ComponentProps<'div'>) {
  const [prop, rest] = splitProps(props, ['class'])

  return (
    <div
      data-slot="card-footer"
      class={cn(
        'bg-muted/50 flex items-center rounded-b-xl border-t p-4 group-data-[size=sm]/card:p-3',
        prop.class
      )}
      {...rest}
    />
  )
}

export { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle }
