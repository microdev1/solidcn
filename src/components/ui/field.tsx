import { cva, type VariantProps } from 'class-variance-authority'

import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import { type ComponentProps, createMemo, For, mergeProps, Show, splitProps } from 'solid-js'

function FieldSet(props: ComponentProps<'fieldset'>) {
  const [prop, rest] = splitProps(props, ['class'])

  return (
    <fieldset
      data-slot="field-set"
      class={cn(
        'flex flex-col gap-4 has-[>[data-slot=checkbox-group]]:gap-3 has-[>[data-slot=radio-group]]:gap-3',
        prop.class
      )}
      {...rest}
    />
  )
}

function FieldLegend(props: ComponentProps<'legend'> & { variant?: 'legend' | 'label' }) {
  const merged = mergeProps({ variant: 'legend' } as const, props)
  const [prop, rest] = splitProps(merged, ['variant', 'class'])

  return (
    <legend
      data-slot="field-legend"
      data-variant={prop.variant}
      class={cn(
        'mb-1.5 font-medium data-[variant=label]:text-sm data-[variant=legend]:text-base',
        prop.class
      )}
      {...rest}
    />
  )
}

function FieldGroup(props: ComponentProps<'div'>) {
  const [prop, rest] = splitProps(props, ['class'])

  return (
    <div
      data-slot="field-group"
      class={cn(
        'group/field-group @container/field-group flex w-full flex-col gap-5 data-[slot=checkbox-group]:gap-3 *:data-[slot=field-group]:gap-4',
        prop.class
      )}
      {...rest}
    />
  )
}

const fieldVariants = cva('data-[invalid=true]:text-destructive gap-2 group/field flex w-full', {
  variants: {
    orientation: {
      vertical: 'flex-col *:w-full [&>.sr-only]:w-auto',
      horizontal:
        'flex-row items-center *:data-[slot=field-label]:flex-auto has-[>[data-slot=field-content]]:items-start has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px',
      responsive:
        'flex-col *:w-full [&>.sr-only]:w-auto @md/field-group:flex-row @md/field-group:items-center @md/field-group:*:w-auto @md/field-group:*:data-[slot=field-label]:flex-auto @md/field-group:has-[>[data-slot=field-content]]:items-start @md/field-group:has-[>[data-slot=field-content]]:[&>[role=checkbox],[role=radio]]:mt-px'
    }
  },
  defaultVariants: {
    orientation: 'vertical'
  }
})

function Field(props: ComponentProps<'div'> & VariantProps<typeof fieldVariants>) {
  const merged = mergeProps({ orientation: 'vertical' } as const, props)
  const [prop, rest] = splitProps(merged, ['orientation', 'class'])

  return (
    <div
      role="group"
      data-slot="field"
      data-orientation={prop.orientation}
      class={cn(fieldVariants({ orientation: prop.orientation }), prop.class)}
      {...rest}
    />
  )
}

function FieldContent(props: ComponentProps<'div'>) {
  const [prop, rest] = splitProps(props, ['class'])

  return (
    <div
      data-slot="field-content"
      class={cn('group/field-content flex flex-1 flex-col gap-0.5 leading-snug', prop.class)}
      {...rest}
    />
  )
}

function FieldLabel(props: ComponentProps<typeof Label>) {
  const [prop, rest] = splitProps(props, ['class'])

  return (
    <Label
      data-slot="field-label"
      class={cn(
        'has-data-checked:bg-primary/5 has-data-checked:border-primary/30 dark:has-data-checked:border-primary/20 dark:has-data-checked:bg-primary/10 group/field-label peer/field-label flex w-fit gap-2 leading-snug group-data-[disabled=true]/field:opacity-50 has-[>[data-slot=field]]:rounded-lg has-[>[data-slot=field]]:border *:data-[slot=field]:p-2.5',
        'has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col',
        prop.class
      )}
      {...rest}
    />
  )
}

function FieldTitle(props: ComponentProps<'div'>) {
  const [prop, rest] = splitProps(props, ['class'])

  return (
    <div
      data-slot="field-label"
      class={cn(
        'flex w-fit items-center gap-2 text-sm leading-snug font-medium group-data-[disabled=true]/field:opacity-50',
        prop.class
      )}
      {...rest}
    />
  )
}

function FieldDescription(props: ComponentProps<'p'>) {
  const [prop, rest] = splitProps(props, ['class'])

  return (
    <p
      data-slot="field-description"
      class={cn(
        'text-muted-foreground text-left text-sm leading-normal font-normal group-has-data-horizontal/field:text-balance [[data-variant=legend]+&]:-mt-1.5',
        'last:mt-0 nth-last-2:-mt-1',
        '[&>a:hover]:text-primary [&>a]:underline [&>a]:underline-offset-4',
        prop.class
      )}
      {...rest}
    />
  )
}

function FieldSeparator(props: ComponentProps<'div'>) {
  const [prop, rest] = splitProps(props, ['class', 'children'])

  return (
    <div
      data-slot="field-separator"
      data-content={!!prop.children}
      class={cn(
        'relative -my-2 h-5 text-sm group-data-[variant=outline]/field-group:-mb-2',
        prop.class
      )}
      {...rest}
    >
      <Separator class="absolute inset-0 top-1/2" />
      <Show when={prop.children}>
        {(children) => (
          <span
            class="text-muted-foreground bg-background relative mx-auto block w-fit px-2"
            data-slot="field-separator-content"
          >
            {children()}
          </span>
        )}
      </Show>
    </div>
  )
}

function FieldError(
  props: ComponentProps<'div'> & {
    errors?: ({ message?: string } | undefined)[]
  }
) {
  const [prop, rest] = splitProps(props, ['class', 'children', 'errors'])

  const content = createMemo(() => {
    if (prop.children) {
      return prop.children
    }

    if (!prop.errors?.length) {
      return null
    }

    const uniqueErrors = [...new Map(prop.errors.map((error) => [error?.message, error])).values()]

    if (uniqueErrors.length == 1) {
      return uniqueErrors[0]?.message
    }

    return (
      <ul class="ml-4 flex list-decimal flex-col gap-1">
        <For each={uniqueErrors}>{(error) => error?.message && <li>{error.message}</li>}</For>
      </ul>
    )
  })

  return (
    <Show when={content()}>
      {(content) => (
        <div
          role="alert"
          data-slot="field-error"
          class={cn('text-destructive text-xs font-normal', prop.class)}
          {...rest}
        >
          {content()}
        </div>
      )}
    </Show>
  )
}

export {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle
}
