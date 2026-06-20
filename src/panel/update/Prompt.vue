<template>
    <Detail title="Nội dung yêu cầu">
        <Field label="Phương án Jailbreak (破限)">
            <template #label-suffix>
                <HelpIcon :help="prompt_break_help" />
            </template>
            <Select
                v-model="store.settings.额外模型解析配置.破限方案"
                :options="[
                    { value: '使用内置破限', label: 'Sử dụng Jailbreak tích hợp' },
                    { value: '使用当前预设', label: 'Sử dụng Preset hiện tại' },
                    { value: '使用其他预设', label: 'Sử dụng Preset khác' }
                ]"
            />
        </Field>

        <Field v-if="store.settings.额外模型解析配置.破限方案 === '使用其他预设'" label="Preset mục tiêu">
            <Select
                v-if="available_preset_names.length > 0"
                v-model="store.settings.额外模型解析配置.其他预设名称"
                :options="available_preset_names"
            />
            <input v-else class="text_pole" type="text" disabled value="Không phát hiện Preset đã lưu nào khả dụng" />
        </Field>

        <Field label="Định dạng phản hồi">
            <template #label-suffix>
                <HelpIcon :help="prompt_toolcall_help" />
            </template>
            <Select
                v-model="store.settings.额外模型解析配置.应答格式"
                :options="response_format_options"
            />
        </Field>

        <Field label="Tương thích luồng giả (Fake Stream)">
            <template #label-suffix>
                <HelpIcon
                    help="Khi tích chọn, phân tích mô hình phụ sẽ yêu cầu AI truyền luồng (stream), giúp tương thích với một số mô hình kênh cần luồng giả để duy trì hoạt động."
                />
            </template>
            <Checkbox v-model="store.settings.额外模型解析配置.兼容假流式">
                <span>Kích hoạt</span>
            </Checkbox>
        </Field>
    </Detail>
</template>

<script setup lang="ts">
import { getAvailableExtraModelPresetNames } from '@/function/update/extra_model_preset';
import { getFunctionCallingApiVersionUnsupportedMessage } from '@/function/is_function_calling_supported';
import Checkbox from '@/panel/component/Checkbox.vue';
import Detail from '@/panel/component/Detail.vue';
import Field from '@/panel/component/Field.vue';
import Select from '@/panel/component/Select.vue';
import prompt_break_help from '@/panel/update/prompt_break.md';
import prompt_toolcall_help from '@/panel/update/prompt_toolcall.md';
import { useDataStore } from '@/store';
import { computed, watch } from 'vue';
import HelpIcon from '../component/HelpIcon.vue';

const store = useDataStore();
const available_preset_names = computed(() => getAvailableExtraModelPresetNames());
const response_format_options = [
    { value: '聊天消息', label: 'Tin nhắn trò chuyện (Chat Message)' },
    { value: '工具调用', label: 'Gọi công cụ (Tool Call)' },
    { value: '格式化输出', label: 'Đầu ra có định dạng (JSON Schema)' }
];

function ensureValidPresetSelection() {
    if (store.settings.额外模型解析配置.破限方案 !== '使用其他预设') {
        return;
    }

    if (available_preset_names.value.length === 0) {
        store.settings.额外模型解析配置.其他预设名称 = '';
        return;
    }

    if (!available_preset_names.value.includes(store.settings.额外模型解析配置.其他预设名称)) {
        [store.settings.额外模型解析配置.其他预设名称] = available_preset_names.value;
    }
}

watch(available_preset_names, ensureValidPresetSelection, { immediate: true });
watch(
    () => store.settings.额外模型解析配置.破限方案,
    () => ensureValidPresetSelection(),
    { immediate: true }
);

watch(
    () => store.settings.额外模型解析配置.应答格式,
    value => {
        if (value === '工具调用') {
            const version_message = getFunctionCallingApiVersionUnsupportedMessage();
            if (version_message) {
                toastr.error(version_message, "[MVU] Không thể sử dụng 'Gọi công cụ'", {
                    timeOut: 5000,
                });
                store.settings.额外模型解析配置.应答格式 = '聊天消息';
                return;
            }
            if (!SillyTavern.ToolManager.isToolCallingSupported()) {
                toastr.error(
                    'Nguồn API hiện tại không hỗ trợ gọi công cụ. Vui lòng chuyển sang mô hình kênh có hỗ trợ tools hoặc sử dụng định dạng phản hồi khác.',
                    "[MVU] Không thể sử dụng 'Gọi công cụ'",
                    {
                        timeOut: 5000,
                    }
                );
                store.settings.额外模型解析配置.应答格式 = '聊天消息';
                return;
            }
        }
    }
);
</script>
