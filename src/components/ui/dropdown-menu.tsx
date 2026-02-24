import { Menu as MenuPrimitive } from '@msviderok/base-ui-solid/menu'

import { cn } from '@/lib/utils'
import { CheckIcon, ChevronRightIcon } from 'lucide-solid'
import { type ComponentProps, mergeProps, splitProps } from 'solid-js'

function DropdownMenu(props: MenuPrimitive.Root.Props) {
  return <MenuPrimitive.Root data-slot="dropdown-menu" {...props} />
}

function DropdownMenuPortal(props: MenuPrimitive.Portal.Props) {
  return <MenuPrimitive.Portal data-slot="dropdown-menu-portal" {...props} />
}

function DropdownMenuTrigger(props: MenuPrimitive.Trigger.Props) {
  return <MenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...props} />
}

function DropdownMenuContent(
  props: MenuPrimitive.Popup.Props &
    Pick<MenuPrimitive.Positioner.Props, 'align' | 'alignOffset' | 'side' | 'sideOffset'>
) {
  const merged = mergeProps(
    {
      align: 'start',
      alignOffset: 0,
      side: 'bottom',
      sideOffset: 4
    } as const,
    props
  )
  const [prop, rest] = splitProps(merged, ['align', 'alignOffset', 'side', 'sideOffset', 'class'])

  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner
        class="isolate z-50 outline-none"
        align={prop.align}
        alignOffset={prop.alignOffset}
        side={prop.side}
        sideOffset={prop.sideOffset}
      >
        <MenuPrimitive.Popup
          data-slot="dropdown-menu-content"
          class={cn(
            'data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 ring-foreground/10 bg-popover text-popover-foreground data-[side=inline-start]:slide-in-from-right-2 data-[side=inline-end]:slide-in-from-left-2 z-50 max-h-(--available-height) w-(--anchor-width) min-w-32 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-lg p-1 shadow-md ring-1 duration-100 outline-none data-closed:overflow-hidden',
            prop.class
          )}
          {...rest}
        />
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  )
}

function DropdownMenuGroup(props: MenuPrimitive.Group.Props) {
  return <MenuPrimitive.Group data-slot="dropdown-menu-group" {...props} />
}

function DropdownMenuLabel(
  props: MenuPrimitive.GroupLabel.Props & {
    inset?: boolean
  }
) {
  const [prop, rest] = splitProps(props, ['inset', 'class'])

  return (
    <MenuPrimitive.GroupLabel
      data-slot="dropdown-menu-label"
      data-inset={prop.inset}
      class={cn(
        'text-muted-foreground px-1.5 py-1 text-xs font-medium data-inset:pl-7',
        prop.class
      )}
      {...rest}
    />
  )
}

function DropdownMenuItem(
  props: MenuPrimitive.Item.Props & {
    inset?: boolean
    variant?: 'default' | 'destructive'
  }
) {
  const merged = mergeProps({ variant: 'default' } as const, props)
  const [prop, rest] = splitProps(merged, ['inset', 'variant', 'class'])

  return (
    <MenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-inset={prop.inset}
      data-variant={prop.variant}
      class={cn(
        "focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 dark:data-[variant=destructive]:focus:bg-destructive/20 data-[variant=destructive]:focus:text-destructive data-[variant=destructive]:*:[svg]:text-destructive not-data-[variant=destructive]:focus:**:text-accent-foreground group/dropdown-menu-item relative flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 data-inset:pl-7 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        prop.class
      )}
      {...rest}
    />
  )
}

function DropdownMenuSub(props: MenuPrimitive.SubmenuRoot.Props) {
  return <MenuPrimitive.SubmenuRoot data-slot="dropdown-menu-sub" {...props} />
}

function DropdownMenuSubTrigger(
  props: MenuPrimitive.SubmenuTrigger.Props & {
    inset?: boolean
  }
) {
  const [prop, rest] = splitProps(props, ['class', 'children', 'inset'])

  return (
    <MenuPrimitive.SubmenuTrigger
      data-slot="dropdown-menu-sub-trigger"
      data-inset={prop.inset}
      class={cn(
        "focus:bg-accent focus:text-accent-foreground data-open:bg-accent data-open:text-accent-foreground not-data-[variant=destructive]:focus:**:text-accent-foreground data-popup-open:bg-accent data-popup-open:text-accent-foreground flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-hidden select-none data-inset:pl-7 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        prop.class
      )}
      {...rest}
    >
      {prop.children}
      <ChevronRightIcon class="ml-auto" />
    </MenuPrimitive.SubmenuTrigger>
  )
}

function DropdownMenuSubContent(props: ComponentProps<typeof DropdownMenuContent>) {
  const merged = mergeProps(
    {
      align: 'start',
      alignOffset: -3,
      side: 'right',
      sideOffset: 0
    } as const,
    props
  )
  const [prop, rest] = splitProps(merged, ['align', 'alignOffset', 'side', 'sideOffset', 'class'])

  return (
    <DropdownMenuContent
      data-slot="dropdown-menu-sub-content"
      class={cn(
        'data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 ring-foreground/10 bg-popover text-popover-foreground w-auto min-w-24 rounded-lg p-1 shadow-lg ring-1 duration-100',
        prop.class
      )}
      align={prop.align}
      alignOffset={prop.alignOffset}
      side={prop.side}
      sideOffset={prop.sideOffset}
      {...rest}
    />
  )
}

function DropdownMenuCheckboxItem(
  props: MenuPrimitive.CheckboxItem.Props & {
    inset?: boolean
  }
) {
  const [prop, rest] = splitProps(props, ['class', 'children', 'inset'])

  return (
    <MenuPrimitive.CheckboxItem
      data-slot="dropdown-menu-checkbox-item"
      data-inset={prop.inset}
      class={cn(
        "focus:bg-accent focus:text-accent-foreground focus:**:text-accent-foreground relative flex cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 data-inset:pl-7 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        prop.class
      )}
      {...rest}
    >
      <span
        class="pointer-events-none absolute right-2 flex items-center justify-center"
        data-slot="dropdown-menu-checkbox-item-indicator"
      >
        <MenuPrimitive.CheckboxItemIndicator>
          <CheckIcon />
        </MenuPrimitive.CheckboxItemIndicator>
      </span>
      {prop.children}
    </MenuPrimitive.CheckboxItem>
  )
}

function DropdownMenuRadioGroup(props: MenuPrimitive.RadioGroup.Props) {
  return <MenuPrimitive.RadioGroup data-slot="dropdown-menu-radio-group" {...props} />
}

function DropdownMenuRadioItem(
  props: MenuPrimitive.RadioItem.Props & {
    inset?: boolean
  }
) {
  const [prop, rest] = splitProps(props, ['class', 'children', 'inset'])

  return (
    <MenuPrimitive.RadioItem
      data-slot="dropdown-menu-radio-item"
      data-inset={prop.inset}
      class={cn(
        "focus:bg-accent focus:text-accent-foreground focus:**:text-accent-foreground relative flex cursor-default items-center gap-1.5 rounded-md py-1 pr-8 pl-1.5 text-sm outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 data-inset:pl-7 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        prop.class
      )}
      {...rest}
    >
      <span
        class="pointer-events-none absolute right-2 flex items-center justify-center"
        data-slot="dropdown-menu-radio-item-indicator"
      >
        <MenuPrimitive.RadioItemIndicator>
          <CheckIcon />
        </MenuPrimitive.RadioItemIndicator>
      </span>
      {prop.children}
    </MenuPrimitive.RadioItem>
  )
}

function DropdownMenuSeparator(props: MenuPrimitive.Separator.Props) {
  const [prop, rest] = splitProps(props, ['class'])

  return (
    <MenuPrimitive.Separator
      data-slot="dropdown-menu-separator"
      class={cn('bg-border -mx-1 my-1 h-px', prop.class)}
      {...rest}
    />
  )
}

function DropdownMenuShortcut(props: ComponentProps<'span'>) {
  const [prop, rest] = splitProps(props, ['class'])

  return (
    <span
      data-slot="dropdown-menu-shortcut"
      class={cn(
        'text-muted-foreground group-focus/dropdown-menu-item:text-accent-foreground ml-auto text-xs tracking-widest',
        prop.class
      )}
      {...rest}
    />
  )
}

export {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuPortal,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger
}
