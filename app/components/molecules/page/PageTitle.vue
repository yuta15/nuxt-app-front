<script setup lang="ts">
const props = withDefaults(defineProps<{
    title:string,
    description?:string,
    }>(),
    {
        description: "",
    }
);
</script>

<template>
    <UPageHeader
        :title="props.title"
        :description="props.description"
        class="text-lg">
    </UPageHeader>
    <USeparator />
</template>