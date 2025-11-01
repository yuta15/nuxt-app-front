import type { IItems } from "~/types/item"

export const useItemsState = () => {
    const endpoint = ''
    const items = useState<IItems>('items', () => ({itemsCount:0, items: []}))
    const fetchItems = async () => {
        const { data } = await useFetch<IItems>(endpoint)
        if (data.value) {
            items.value = data.value
        }
    }
    return { items, fetchItems }
}