import { useSearchContext } from "@/hooks/search/useSearchContext"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select"

export function SelectOrder() {
  const { order, setOrder } = useSearchContext()

  return (
    <div className="container flex w-full items-center justify-end gap-4">
      <Select
        value={order === "asc" ? "Crescente" : "Decrescente"}
        onValueChange={(value) => {
          if (value) {
            setOrder(value as "asc" | "desc")
          }
        }}
      >
        <SelectTrigger className="w-full max-w-48">
          <SelectValue placeholder="Ordenação" />
        </SelectTrigger>

        <SelectContent>
          <SelectGroup>
            <SelectItem value="asc">Crescente</SelectItem>
            <SelectItem value="desc">Decrescente</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  )
}
