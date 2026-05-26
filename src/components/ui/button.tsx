import * as React from "react"

import { cn } from "@/lib/utils"

type Variant =
  | "default"
  | "outline"
  | "secondary"
  | "ghost"
  | "destructive"
  | "link"
type Size = "default" | "sm" | "lg"

function Button({
  className,
  variant = "default",
  size = "default",
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant
  size?: Size
  nativeButton?: boolean
  render?: React.ReactElement
}) {
  const variantClass: Record<string, string> = {
    default: "btn-primary",
    outline: "btn-outline-primary",
    secondary: "btn-secondary",
    ghost: "btn-link",
    destructive: "btn-danger",
    link: "btn-link",
  }

  const sizeClass = size === "sm" ? "btn-sm" : size === "lg" ? "btn-lg" : ""

  const classes = cn(
    "btn",
    variantClass[variant] ?? variantClass.default,
    sizeClass,
    className
  )

  // Support render prop for links (used in pagination)
  const nativeButton = (props as any).nativeButton !== false
  const render = (props as any).render as React.ReactElement | undefined

  if (!nativeButton && render) {
    const renderProps = (render.props || {}) as Record<string, any>
    return React.cloneElement(
      render as React.ReactElement<Record<string, any>>,
      {
        className: cn(renderProps.className, classes),
        ...renderProps,
        ...props,
      } as Record<string, any>
    )
  }

  return (
    <button data-slot="button" className={classes} {...props}>
      {children}
    </button>
  )
}

export { Button }
