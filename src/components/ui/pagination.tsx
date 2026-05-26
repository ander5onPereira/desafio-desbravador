import * as React from "react"

import { cn } from "@/lib/utils"
import { ChevronLeft, ChevronRight } from "lucide-react"

function Pagination({ className, ...props }: React.ComponentProps<"nav">) {
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      data-slot="pagination"
      className={cn("d-flex justify-content-center w-100", className)}
      {...props}
    />
  )
}

function PaginationContent({
  className,
  ...props
}: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="pagination-content"
      className={cn("pagination", className)}
      {...props}
    />
  )
}

function PaginationItem({ className, ...props }: React.ComponentProps<"li">) {
  return (
    <li
      data-slot="pagination-item"
      className={cn("page-item", className)}
      {...props}
    />
  )
}

type PaginationLinkProps = {
  isActive?: boolean
} & React.ComponentProps<"a">

function PaginationLink({
  className,
  isActive,
  children,
  ...props
}: PaginationLinkProps) {
  return (
    <a
      data-slot="pagination-link"
      className={cn("page-link", isActive ? "active" : "", className)}
      aria-current={isActive ? "page" : undefined}
      {...props}
    >
      {children}
    </a>
  )
}

function PaginationPrevious({
  className,
  text = "",
  ...props
}: React.ComponentProps<"a"> & { text?: string }) {
  return (
    <a
      className={cn("page-link", className)}
      aria-label="Go to previous page"
      {...props}
    >
      <ChevronLeft /> <span className="d-none d-sm-inline">{text}</span>
    </a>
  )
}

function PaginationNext({
  className,
  text = "",
  ...props
}: React.ComponentProps<"a"> & { text?: string }) {
  return (
    <a
      className={cn("page-link", className)}
      aria-label="Go to next page"
      {...props}
    >
      <span className="d-none d-sm-inline">{text}</span> <ChevronRight />
    </a>
  )
}

function PaginationEllipsis({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden
      data-slot="pagination-ellipsis"
      className={cn("page-link disabled", className)}
      {...props}
    >
      …
    </span>
  )
}

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
}
