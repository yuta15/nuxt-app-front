export interface IItem {
    id: string
    title: string
    comment: string
    fromDate: Date
    toDate: Date
}

export interface IItems {
    itemsCount: number
    items: IItem[]
}