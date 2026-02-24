import { Separator as SeparatorPrimitive } from '@msviderok/base-ui-solid/separator'

import { cn } from '@/lib/utils'
import { mergeProps, splitProps } from 'solid-js'

function Separator(props: SeparatorPrimitive.Props) {
  const merged = mergeProps({ orientation: 'horizontal' } as const, props)
  const [prop, rest] = splitProps(merged, ['class', 'orientation'])

  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={prop.orientation}
      class={cn(
        'bg-border shrink-0 data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch',
        prop.class
      )}
      {...rest}
    />
  )
}

export { Separator }
