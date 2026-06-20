<template>
    <Detail title="Nguồn mô hình">
        <Select
            v-model="store.settings.额外模型解析配置.模型来源"
            :options="[
                { value: '与插头相同', label: 'Giống API chính (Plugin)' },
                { value: '自定义', label: 'Tự định nghĩa (Custom)' }
            ]"
        />

        <template v-if="store.settings.额外模型解析配置.模型来源 === '自定义'">
            <div class="mvu-field-grid">
                <Field label="Địa chỉ API (URL)">
                    <input
                        v-model="store.settings.额外模型解析配置.api地址"
                        type="text"
                        class="text_pole"
                        placeholder="http://localhost:1234/v1"
                    />
                </Field>

                <Field label="Khóa API (Key)">
                    <input
                        v-model="store.settings.额外模型解析配置.密钥"
                        type="password"
                        class="text_pole"
                        placeholder="Để trống nếu không cần API Key"
                    />
                </Field>

                <Field label="Tên mô hình (Model)">
                    <ModelSelect />
                </Field>
            </div>

            <Detail title="Tham số nâng cao">
                <div v-if="!additional_extra_configuration_supported" class="mvu-note">
                    ⚠️ Phiên bản SillyTavern Helper quá thấp, không hỗ trợ cấu hình dưới đây
                </div>

                <div class="mvu-field-grid">
                    <Field label="Token phản hồi tối đa">
                        <input
                            v-model.number="store.settings.额外模型解析配置.最大回复token数"
                            :disabled="!additional_extra_configuration_supported"
                            type="number"
                            class="text_pole"
                            min="0"
                            step="128"
                            placeholder="4096"
                        />
                    </Field>

                    <Field label="Số lượng lịch sử trò chuyện">
                        <RangeNumber
                            v-model="store.settings.额外模型解析配置.max_chat_history"
                            :disabled="!additional_extra_configuration_supported"
                            :min="2"
                            :max="100"
                            :step="1"
                        />
                    </Field>

                    <Field label="Nhiệt độ (Temperature)">
                        <RangeNumber
                            v-model="store.settings.额外模型解析配置.温度"
                            :disabled="!additional_extra_configuration_supported"
                            :min="0"
                            :max="2"
                            :step="0.01"
                        />
                    </Field>

                    <Field label="Phạt tần suất (Frequency Penalty)">
                        <RangeNumber
                            v-model="store.settings.额外模型解析配置.频率惩罚"
                            :disabled="!additional_extra_configuration_supported"
                            :min="-2"
                            :max="2"
                            :step="0.01"
                        />
                    </Field>

                    <Field label="Phạt sự hiện diện (Presence Penalty)">
                        <RangeNumber
                            v-model="store.settings.额外模型解析配置.存在惩罚"
                            :disabled="!additional_extra_configuration_supported"
                            :min="-2"
                            :max="2"
                            :step="0.01"
                        />
                    </Field>

                    <Field label="Top P">
                        <RangeNumber
                            v-model="store.settings.额外模型解析配置.top_p"
                            :disabled="!additional_extra_configuration_supported"
                            :min="0"
                            :max="1"
                            :step="0.01"
                        />
                    </Field>

                    <Field label="Top K">
                        <RangeNumber
                            v-model="store.settings.额外模型解析配置.top_k"
                            :disabled="!additional_extra_configuration_supported"
                            :min="0"
                            :max="500"
                            :step="1"
                        />
                    </Field>
                </div>
            </Detail>
        </template>
    </Detail>
</template>

<script setup lang="ts">
import Detail from '@/panel/component/Detail.vue';
import Field from '@/panel/component/Field.vue';
import ModelSelect from '@/panel/component/ModelSelect.vue';
import RangeNumber from '@/panel/component/RangeNumber.vue';
import Select from '@/panel/component/Select.vue';
import { useDataStore } from '@/store';
import { compare } from 'compare-versions';

const store = useDataStore();

const additional_extra_configuration_supported = compare(store.versions.tavernhelper, '4.0.14', '>=');
</script>

<style scoped>
.mvu-field-grid {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
}

.mvu-note {
    opacity: 0.85;
    color: var(--SmartThemeEmColor, inherit);
}
</style>
