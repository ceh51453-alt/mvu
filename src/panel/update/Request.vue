<template>
    <Detail title="Chiến lược gửi yêu cầu">
        <Field label="Phương thức gửi yêu cầu">
            <template #label-suffix>
                <HelpIcon :help="request_method_help" />
            </template>
            <Select
                v-model="store.settings.额外模型解析配置.请求方式"
                :options="[
                    { value: '依次请求，失败后重试', label: 'Gửi lần lượt, thử lại nếu thất bại' },
                    { value: '同时请求多次', label: 'Gửi đồng thời nhiều lần' },
                    { value: '先请求一次, 失败后再同时请求多次', label: 'Thử trước một lần, thất bại thì gửi đồng thời nhiều lần' }
                ]"
            />
        </Field>

        <Field label="Số lần gửi yêu cầu">
            <RangeNumber
                v-model="store.settings.额外模型解析配置.请求次数"
                :min="
                    store.settings.额外模型解析配置.请求方式 === '先请求一次, 失败后再同时请求多次'
                        ? 2
                        : 1
                "
                :max="10"
                :step="1"
            />
        </Field>

        <Field label="Tự động gửi yêu cầu">
            <template #label-suffix>
                <HelpIcon
                    help="Nếu tắt, khi AI hoàn thành phản hồi sẽ không tự động kích hoạt phân tích mô hình phụ nữa. Thay vào đó, bạn cần phải nhấp thủ công vào nút 'Thử lại phân tích mô hình phụ' để tiến hành phân tích và thêm thẻ giữ chỗ thanh trạng thái '<StatusPlaceHolderImpl/>'"
                />
            </template>
            <Checkbox v-model="store.settings.额外模型解析配置.启用自动请求">
                <span>Kích hoạt</span>
            </Checkbox>
        </Field>
    </Detail>
</template>

<script setup lang="ts">
import Checkbox from '@/panel/component/Checkbox.vue';
import Detail from '@/panel/component/Detail.vue';
import Field from '@/panel/component/Field.vue';
import HelpIcon from '@/panel/component/HelpIcon.vue';
import RangeNumber from '@/panel/component/RangeNumber.vue';
import Select from '@/panel/component/Select.vue';
import request_method_help from '@/panel/update/request_method.md';
import { useDataStore } from '@/store';
import { compare } from 'compare-versions';
import { watch } from 'vue';

const store = useDataStore();

watch(
    () => store.settings.额外模型解析配置.请求方式,
    value => {
        if (value !== '依次请求，失败后重试' && compare(store.versions.tavernhelper, '4.4.3', '<')) {
            toastr.warning(
                'Vui lòng nâng cấp TavernHelper lên phiên bản 4.4.3 hoặc cao hơn, nếu không tính năng gửi yêu cầu đồng thời có thể làm mất tác dụng của thiết lập truyền luồng (stream) của preset.',
                '[MVU] Gửi yêu cầu đồng thời có thể xảy ra sự cố',
                {
                    timeOut: 5000,
                }
            );
        }
    }
);
</script>
