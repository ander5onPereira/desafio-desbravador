import * as React from "react"

import { cn } from "@/lib/utils"

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      data-slot="label"
      className={cn("form-label d-flex align-items-center gap-2", className)}
      {...props}
    />
  )
}

export { Label }
