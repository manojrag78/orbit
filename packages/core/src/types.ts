// Core type primitives used across ORBIT packages

export type Prettify<T> = { [K in keyof T]: T[K] } & {}

export type Nullable<T> = T | null

export type Optional<T> = T | undefined

export type MaybePromise<T> = T | Promise<T>

export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K]
}

export type DeepRequired<T> = {
  [K in keyof T]-?: T[K] extends object ? DeepRequired<T[K]> : NonNullable<T[K]>
}

export type KeysOfType<T, V> = {
  [K in keyof T]: T[K] extends V ? K : never
}[keyof T]

export type ValueOf<T> = T[keyof T]

export type Entries<T> = { [K in keyof T]: [K, T[K]] }[keyof T][]

/** Make certain properties required */
export type WithRequired<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>

/** Make certain properties optional */
export type WithOptional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>

/** Sizes used across components */
export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

/** Common component variants */
export type Variant =
  'default' | 'primary' | 'secondary' | 'destructive' | 'ghost' | 'outline' | 'link'

/** Status colors */
export type Status = 'default' | 'success' | 'warning' | 'error' | 'info'

/** Orientation */
export type Orientation = 'horizontal' | 'vertical'

/** Side for positioning */
export type Side = 'top' | 'right' | 'bottom' | 'left'

/** Alignment */
export type Align = 'start' | 'center' | 'end'

/** Override props: take base props and override specific keys */
export type Override<T, U> = Omit<T, keyof U> & U
