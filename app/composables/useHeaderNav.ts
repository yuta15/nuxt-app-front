import { ref } from 'vue';


export const useHeaderNav = () => {
    const nav = ref([
        { label: 'Home', to: '/', icon: 'ic:sharp-home' },
        { label: 'Docs', to: '/docs', icon: 'clarity:document-solid' },
        { label: 'Calendar', to: '/calendar', icon: 'ic:baseline-calendar-month' }
    ])
    return nav
}