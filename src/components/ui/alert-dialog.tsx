import { AlertDialog as AlertDialogPrimitive } from '@msviderok/base-ui-solid'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { type ComponentProps, mergeProps, splitProps } from 'solid-js'

function AlertDialog(props: AlertDialogPrimitive.Root.Props) {
  return <AlertDialogPrimitive.Root data-slot="alert-dialog" {...props} />
}

function AlertDialogTrigger(props: AlertDialogPrimitive.Trigger.Props) {
  return <AlertDialogPrimitive.Trigger data-slot="alert-dialog-trigger" {...props} />
}

function AlertDialogPortal(props: AlertDialogPrimitive.Portal.Props) {
  return <AlertDialogPrimitive.Portal data-slot="alert-dialog-portal" {...props} />
}

function AlertDialogOverlay(props: AlertDialogPrimitive.Backdrop.Props) {
  const [prop, rest] = splitProps(props, ['class'])

  return (
    <AlertDialogPrimitive.Backdrop
      data-slot="alert-dialog-overlay"
      class={cn(
        'data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 fixed inset-0 isolate z-50 bg-black/10 duration-100 supports-backdrop-filter:backdrop-blur-xs',
        prop.class
      )}
      {...rest}
    />
  )
}

function AlertDialogContent(
  props: AlertDialogPrimitive.Popup.Props & {
    size?: 'default' | 'sm'
  }
) {
  const merged = mergeProps({ size: 'default' } as const, props)
  const [prop, rest] = splitProps(merged, ['class', 'size'])

  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <AlertDialogPrimitive.Popup
        data-slot="alert-dialog-content"
        data-size={prop.size}
        class={cn(
          'data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 bg-background ring-foreground/10 group/alert-dialog-content fixed top-1/2 left-1/2 z-50 grid w-full -translate-x-1/2 -translate-y-1/2 gap-4 rounded-xl p-4 ring-1 duration-100 outline-none data-[size=default]:max-w-xs data-[size=sm]:max-w-xs data-[size=default]:sm:max-w-sm',
          prop.class
        )}
        {...rest}
      />
    </AlertDialogPortal>
  )
}

function AlertDialogHeader(props: ComponentProps<'div'>) {
  const [prop, rest] = splitProps(props, ['class'])

  return (
    <div
      data-slot="alert-dialog-header"
      class={cn(
        'grid grid-rows-[auto_1fr] place-items-center gap-1.5 text-center has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] has-data-[slot=alert-dialog-media]:gap-x-4 sm:group-data-[size=default]/alert-dialog-content:place-items-start sm:group-data-[size=default]/alert-dialog-content:text-left sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]',
        prop.class
      )}
      {...rest}
    />
  )
}

function AlertDialogFooter(props: ComponentProps<'div'>) {
  const [prop, rest] = splitProps(props, ['class'])

  return (
    <div
      data-slot="alert-dialog-footer"
      class={cn(
        'bg-muted/50 -mx-4 -mb-4 flex flex-col-reverse gap-2 rounded-b-xl border-t p-4 group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end',
        prop.class
      )}
      {...rest}
    />
  )
}

function AlertDialogMedia(props: ComponentProps<'div'>) {
  const [prop, rest] = splitProps(props, ['class'])

  return (
    <div
      data-slot="alert-dialog-media"
      class={cn(
        "bg-muted mb-2 inline-flex size-10 items-center justify-center rounded-md sm:group-data-[size=default]/alert-dialog-content:row-span-2 *:[svg:not([class*='size-'])]:size-6",
        prop.class
      )}
      {...rest}
    />
  )
}

function AlertDialogTitle(props: ComponentProps<typeof AlertDialogPrimitive.Title>) {
  const [prop, rest] = splitProps(props, ['class'])

  return (
    <AlertDialogPrimitive.Title
      data-slot="alert-dialog-title"
      class={cn(
        'text-base font-medium sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2',
        prop.class
      )}
      {...rest}
    />
  )
}

function AlertDialogDescription(props: ComponentProps<typeof AlertDialogPrimitive.Description>) {
  const [prop, rest] = splitProps(props, ['class'])

  return (
    <AlertDialogPrimitive.Description
      data-slot="alert-dialog-description"
      class={cn(
        'text-muted-foreground *:[a]:hover:text-foreground text-sm text-balance md:text-pretty *:[a]:underline *:[a]:underline-offset-3',
        prop.class
      )}
      {...rest}
    />
  )
}

function AlertDialogAction(props: ComponentProps<typeof Button>) {
  const [prop, rest] = splitProps(props, ['class'])
  return <Button data-slot="alert-dialog-action" class={cn(prop.class)} {...rest} />
}

function AlertDialogCancel(
  props: AlertDialogPrimitive.Close.Props & Pick<ComponentProps<typeof Button>, 'variant' | 'size'>
) {
  const merged = mergeProps({ variant: 'outline', size: 'default' } as const, props)
  const [prop, rest] = splitProps(merged, ['class', 'variant', 'size'])

  return (
    <AlertDialogPrimitive.Close
      data-slot="alert-dialog-cancel"
      class={cn(prop.class)}
      render={(props) => <Button variant={prop.variant} size={prop.size} {...props} />}
      {...rest}
    />
  )
}

export {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger
}
