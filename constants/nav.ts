export type NavItem = {
    label: string
    to: string
    icon?: string
}

export const NAV_ITEMS: readonly NavItem[] = Object.freeze([
    { label: 'Home', to: '/', icon: 'ic:sharp-home' },
    { label: 'Docs', to: '/docs', icon: 'clarity:document-solid' },
    { label: 'Calendar', to: '/calendar', icon: 'ic:baseline-calendar-month' },
])
