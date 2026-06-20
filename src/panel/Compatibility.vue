<template>
    <Section label="Tính tương thích">
        <template #content>
            <Checkbox v-model="store.settings.兼容性.更新到聊天变量">
                <span>Cập nhật biến vào biến trò chuyện (Chat Variables)</span>
                <HelpIcon
                    help="Khi được kích hoạt, tất cả kết quả cập nhật biến cũng sẽ được ghi vào biến trò chuyện. Nếu một số card nhân vật cũ không thể hoạt động bình thường, bạn có thể bật công tắc này."
                />
            </Checkbox>

            <Checkbox v-model="store.settings.兼容性.显示老旧功能">
                <span>Hiển thị các tính năng cũ</span>
            </Checkbox>

            <Checkbox v-model="store.settings.兼容性.sandas不视为user消息">
                <span>Không coi sandas là tin nhắn của user</span>
                <HelpIcon :help="sandas_message_help" />
            </Checkbox>
        </template>
    </Section>
</template>

<script setup lang="ts">
import Checkbox from '@/panel/component/Checkbox.vue';
import HelpIcon from '@/panel/component/HelpIcon.vue';
import Section from '@/panel/component/Section.vue';
import sandas_message_help from '@/panel/compatibility_sandas_message.md';
import { useDataStore } from '@/store';

const store = useDataStore();
</script>
