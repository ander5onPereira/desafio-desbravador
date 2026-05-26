import { useSearchContext } from "@/hooks/search/useSearchContext"

export function SelectOrder() {
  const { order, setOrder } = useSearchContext()

  return (
    <div className="d-flex justify-content-end w-100">
      <select
        className="form-select w-auto"
        value={order}
        onChange={(e) => setOrder(e.target.value as "asc" | "desc")}
        aria-label="Ordenação"
      >
        <option value="asc">Crescente</option>
        <option value="desc">Decrescente</option>
      </select>
    </div>
  )
}
