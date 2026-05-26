import { cn } from "@/lib/utils"

function Separator({
  className,
  orientation = "horizontal",
  ...props
}: { className?: string; orientation?: "horizontal" | "vertical" } & any) {
  if (orientation === "vertical") {
    return <div className={cn("vr", className)} {...props} />
  }

  return (
    <hr data-slot="separator" className={cn("my-3", className)} {...props} />
  )
}

export { Separator }
