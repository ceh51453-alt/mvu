<template>
    <Section label="Cài đặt thông báo">
        <template #content>
            <Checkbox v-model="store.settings.通知.MVU框架加载成功">
                <span>Thông báo khi tải thành công Khung MVU</span>
            </Checkbox>
            <Checkbox v-model="store.settings.通知.变量初始化成功">
                <span>Thông báo khi khởi tạo biến thành công</span>
            </Checkbox>
            <Checkbox v-model="store.settings.通知.变量更新出错">
                <span>Thông báo khi xảy ra lỗi khởi tạo/cập nhật biến</span>
            </Checkbox>
            <Checkbox v-model="store.settings.通知.额外模型解析中">
                <span>Thông báo khi đang phân tích mô hình phụ</span>
            </Checkbox>
        </template>
    </Section>
</template>

<script setup lang="ts">
import Checkbox from '@/panel/component/Checkbox.vue';
import Section from '@/panel/component/Section.vue';
import { useDataStore } from '@/store';

const store = useDataStore();
</script>
