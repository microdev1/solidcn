import { Select as SelectPrimitive } from '@msviderok/base-ui-solid/select'

import { cn } from '@/lib/utils'
import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from 'lucide-solid'
import { type ComponentProps, mergeProps, splitProps } from 'solid-js'

const Select = SelectPrimitive.Root

function SelectGroup(props: SelectPrimitive.Group.Props) {
  const [prop, rest] = splitProps(props, ['class'])

  return (
    <SelectPrimitive.Group
      data-slot="select-group"
      class={cn('scroll-my-1 p-1', prop.class)}
      {...rest}
    />
  )
}

function SelectValue(props: SelectPrimitive.Value.Props) {
  const [prop, rest] = splitProps(props, ['class'])

  return (
    <SelectPrimitive.Value
      data-slot="select-value"
      class={cn('flex flex-1 text-left', prop.class)}
      {...rest}
    />
  )
}

function SelectTrigger(
  props: SelectPrimitive.Trigger.Props & {
    size?: 'sm' | 'default'
  }
) {
  const merged = mergeProps(
    {
      size: 'default'
    } as const,
    props
  )
  const [prop, rest] = splitProps(merged, ['class', 'children', 'size'])

  return (
    <SelectPrimitive.Trigger
      data-slot="select-trigger"
      data-size={prop.size}
      class={cn(
        "border-input data-placeholder:text-muted-foreground dark:bg-input/30 dark:hover:bg-input/50 focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:aria-invalid:border-destructive/50 flex w-fit items-center justify-between gap-1.5 rounded-lg border bg-transparent py-2 pr-2 pl-2.5 text-sm whitespace-nowrap transition-colors outline-none select-none focus-visible:ring-3 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:ring-3 data-[size=default]:h-8 data-[size=sm]:h-7 data-[size=sm]:rounded-[min(var(--radius-md),10px)] *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-1.5 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        prop.class
      )}
      {...rest}
    >
      {prop.children}
      <SelectPrimitive.Icon
        render={() => <ChevronDownIcon class="text-muted-foreground pointer-events-none size-4" />}
      />
    </SelectPrimitive.Trigger>
  )
}

function SelectContent(
  props: SelectPrimitive.Popup.Props &
    Pick<
      SelectPrimitive.Positioner.Props,
      'align' | 'alignOffset' | 'side' | 'sideOffset' | 'alignItemWithTrigger'
    >
) {
  const merged = mergeProps(
    {
      side: 'bottom',
      sideOffset: 4,
      align: 'center',
      alignOffset: 0,
      alignItemWithTrigger: true
    } as const,
    props
  )
  const [prop, rest] = splitProps(merged, [
    'class',
    'children',
    'side',
    'sideOffset',
    'align',
    'alignOffset',
    'alignItemWithTrigger'
  ])

  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Positioner
        side={prop.side}
        sideOffset={prop.sideOffset}
        align={prop.align}
        alignOffset={prop.alignOffset}
        alignItemWithTrigger={prop.alignItemWithTrigger}
        class="isolate z-50"
      >
        <SelectPrimitive.Popup
          data-slot="select-content"
          data-align-trigger={prop.alignItemWithTrigger}
          class={cn(
            'bg-popover text-popover-foreground data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 ring-foreground/10 data-[side=inline-start]:slide-in-from-right-2 data-[side=inline-end]:slide-in-from-left-2 relative isolate z-50 max-h-(--available-height) w-(--anchor-width) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg shadow-md ring-1 duration-100 data-[align-trigger=true]:animate-none',
            prop.class
          )}
          {...rest}
        >
          <SelectScrollUpButton />
          <SelectPrimitive.Item>{prop.children}</SelectPrimitive.Item>
          <SelectScrollDownButton />
        </SelectPrimitive.Popup>
      </SelectPrimitive.Positioner>
    </SelectPrimitive.Portal>
  )
}

function SelectLabel(props: SelectPrimitive.GroupLabel.Props) {
  const [prop, rest] = splitProps(props, ['class'])

  return (
    <SelectPrimitive.GroupLabel
      data-slot="select-label"
      class={cn('text-muted-foreground px-1.5 py-1 text-xs', prop.class)}
      {...rest}
    />
  )
}

function SelectItem(props: SelectPrimitive.Item.Props) {
  const [prop, rest] = splitProps(props, ['class', 'children'])

  return (
    <SelectPrimitive.Item
      data-slot="select-item"
      class={cn(
        "focus:bg-accent focus:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground relative flex w-full cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2",
        prop.class
      )}
      {...rest}
    >
      <SelectPrimitive.ItemText class="flex flex-1 shrink-0 gap-2 whitespace-nowrap">
        {prop.children}
      </SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator
        render={(props) => (
          <span
            class="pointer-events-none absolute right-2 flex size-4 items-center justify-center"
            {...props}
          />
        )}
      >
        <CheckIcon class="pointer-events-none" />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}

function SelectSeparator(props: SelectPrimitive.Separator.Props) {
  const [prop, rest] = splitProps(props, ['class'])

  return (
    <SelectPrimitive.Separator
      data-slot="select-separator"
      class={cn('bg-border pointer-events-none -mx-1 my-1 h-px', prop.class)}
      {...rest}
    />
  )
}

function SelectScrollUpButton(props: ComponentProps<typeof SelectPrimitive.ScrollUpArrow>) {
  const [prop, rest] = splitProps(props, ['class'])

  return (
    <SelectPrimitive.ScrollUpArrow
      data-slot="select-scroll-up-button"
      class={cn(
        "bg-popover top-0 z-10 flex w-full cursor-default items-center justify-center py-1 [&_svg:not([class*='size-'])]:size-4",
        prop.class
      )}
      {...rest}
    >
      <ChevronUpIcon />
    </SelectPrimitive.ScrollUpArrow>
  )
}

function SelectScrollDownButton(props: ComponentProps<typeof SelectPrimitive.ScrollDownArrow>) {
  const [prop, rest] = splitProps(props, ['class'])

  return (
    <SelectPrimitive.ScrollDownArrow
      data-slot="select-scroll-down-button"
      class={cn(
        "bg-popover bottom-0 z-10 flex w-full cursor-default items-center justify-center py-1 [&_svg:not([class*='size-'])]:size-4",
        prop.class
      )}
      {...rest}
    >
      <ChevronDownIcon />
    </SelectPrimitive.ScrollDownArrow>
  )
}

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue
}
