<template>
    <select v-model="model" class="text_pole">
        <template v-for="option in normalizedOptions" :key="option.value">
            <option :value="option.value">{{ option.label }}</option>
        </template>
    </select>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const model = defineModel<string>({ required: true });

const props = defineProps<{ options: (string | { value: string; label: string })[] }>();

const normalizedOptions = computed(() =>
    props.options.map(option => {
        if (typeof option === 'string') {
            return { value: option, label: option };
        }
        return option;
    })
);
</script>
