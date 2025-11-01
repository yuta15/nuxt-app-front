export default defineAppConfig({
    ui: {
        header: {
            slots: {
                container: 'flex items-center justify-between gap-3 h-full max-w-full'
            }
        },
        container: {
            base: 'w-full max-w-full mx-auto px-4 sm:px-6 lg:px-8'
        },
        pageHeader: {
            slots: {
                root: 'relative border-b border-default py-2',
                title: 'sm:text-2xl text-pretty text-highlighted',
                description: 'text-md text-pretty text-muted'
            }
        }
    }
});