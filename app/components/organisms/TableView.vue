<script setup lang="ts">
const currentPath = useCurrentPage()
const data = ref([
    {
        id:"11111111",
        name: "name1",
        value: "value1"
    },
    {
        id:"22222222",
        name: "name2",
        value: "value2"
    },
    {
        id:"33333333",
        name: "name3",
        value: "value3"
    },
    {
        id:"44444444",
        name: "name4",
        value: "value4"
    },
])


</script>

<template>
    <UPage>
        <MoleculesPageTitle :title="currentPath" />
        <UPageBody>
            <UTable :data="data" class="flex-1" />
        </UPageBody>
    </UPage>
</template>