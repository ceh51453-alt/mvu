import { isExtraModelSupported } from '@/function/is_extra_model_supported';
import { isFunctionCallingSupported } from '@/function/is_function_calling_supported';
import { invokeExtraModelWithStrategy } from '@/function/update/invoke_extra_model';
import { handleVariablesInMessage } from '@/function/update_variables';
import { useDataStore } from '@/store';

export async function onMessageReceived(
    message_id: number,
    { force = false }: { force?: boolean } = {}
) {
    const current_chatmsg = getChatMessages(message_id).at(-1);
    if (!current_chatmsg) {
        return;
    }

    const store = useDataStore();
    if (
        store.settings.兼容性.sandas不视为user消息 === false &&
        current_chatmsg.name !== SillyTavern.name2
    ) {
        return;
    }

    const message_content = current_chatmsg.message;
    if (message_content.length < 5) {
        //MESSAGE_RECEIVED 有时候也会在请求的一开始递交，会包含一个 "..." 的消息
        return;
    }
    store.runtimes.is_during_extra_analysis = false;

    if (
        store.settings.更新方式 === '随AI输出' ||
        (store.settings.额外模型解析配置.应答格式 === '工具调用' &&
            !isFunctionCallingSupported()) ||
        !(await isExtraModelSupported())
    ) {
        await handleVariablesInMessage(message_id);
        return;
    }

    if (SillyTavern.chat.length <= 1) {
        console.log('[MVU] Không bao giờ thực hiện phân tích mô hình phụ đối với tầng đầu tiên');
        return;
    }

    if (!force && store.settings.额外模型解析配置.启用自动请求 === false) {
        console.log('[MVU] Không tự động kích hoạt phân tích mô hình phụ');
        return;
    }

    const result = await invokeExtraModelWithStrategy();
    if (result !== null) {
        const chat_message = getChatMessages(message_id);

        await setChatMessages(
            [
                {
                    message_id,
                    message: chat_message[0].message.trimEnd() + '\n\n' + result,
                },
            ],
            {
                refresh: 'none',
            }
        );
    } else {
        toastr.error(
            'Khuyên dùng điều chỉnh phương thức cập nhật biến, xem chi tiết tại "Trình xem nhật ký" (biểu tượng đũa phép ở góc dưới bên trái ô nhập liệu)',
            '[MVU Phân tích Mô hình Phụ] Cập nhật biến thất bại'
        );
    }
    await handleVariablesInMessage(message_id);
}
