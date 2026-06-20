<template>
    <Select v-model="store.settings.更新方式" :options="[
        { value: '随AI输出', label: 'Theo đầu ra AI' },
        { value: '额外模型解析', label: 'Phân tích mô hình phụ (Khuyên dùng)' }
    ]" />

    <template
        v-if="
            store.runtimes.unsupported_warnings !== '' && store.settings.更新方式 === '额外模型解析'
        "
    >
        <div class="mvu-warning">
            <span class="mvu-warning__icon">ℹ️</span>
            <span class="mvu-warning__text">
                Lorebook [{{ store.runtimes.unsupported_warnings }}] chưa tương thích với phân tích mô hình phụ, được xem là mục
                [mvu_plot] (chỉ gửi cho AI cốt truyện, không gửi cho AI cập nhật biến).
                <HelpIcon :help="update_method_help" />
            </span>
        </div>
    </template>
</template>

<script setup lang="ts">
import HelpIcon from '@/panel/component/HelpIcon.vue';
import Select from '@/panel/component/Select.vue';
import update_method_help from '@/panel/update_method.md';
import { useDataStore } from '@/store';

const store = useDataStore();
</script>

<style scoped>
.mvu-warning {
    margin-top: 0.5rem;
    padding: 0.55rem 0.7rem;
    border: 1px solid color-mix(in srgb, var(--SmartThemeEmColor, #d39e00) 35%, transparent);
    border-radius: 10px;
    background-color: color-mix(in srgb, var(--SmartThemeEmColor, #fff3cd) 15%, transparent);
    color: var(--SmartThemeEmColor, #856404);
    display: grid;
    grid-template-columns: auto 1fr;
    column-gap: 0.5rem;
    align-items: center;
}

.mvu-warning__icon {
    line-height: 1;
}

.mvu-warning__text {
    word-break: break-word;
}
</style>
