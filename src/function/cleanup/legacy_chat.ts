import { cleanupMessageVariables } from '@/function/cleanup/cleanup_variables';
import { useDataStore } from '@/store';

export async function checkAndCleanupLegacyChat() {
    const store = useDataStore();
    if (
        !store.settings.自动清理变量.启用 ||
        SillyTavern.chat.length <= store.settings.自动清理变量.要保留变量的最近楼层数 + 5 ||
        !_.has(SillyTavern.chat, [1, 'variables', 0, 'stat_data']) ||
        _.has(SillyTavern.chat, [1, 'variables', 0, 'ignore_cleanup'])
    ) {
        return;
    }

    const result = await SillyTavern.callGenericPopup(
        'Phát hiện có thể dọn dẹp các biến cũ trong file chat để giảm dung lượng file, bạn có muốn dọn dẹp không? (Việc sao lưu sẽ tốn khá nhiều bộ nhớ, trên điện thoại khuyên bạn nên đóng các ứng dụng chạy nền khác trước khi thực hiện, hoặc thực hiện sao lưu trên máy tính)',
        SillyTavern.POPUP_TYPE.CONFIRM,
        '',
        {
            okButton: 'Chỉ dọn dẹp',
            cancelButton: 'Không nhắc lại',
            customButtons: ['Sao lưu và dọn dẹp'],
        }
    );

    if (
        result === SillyTavern.POPUP_RESULT.CANCELLED ||
        result === SillyTavern.POPUP_RESULT.NEGATIVE
    ) {
        _.set(SillyTavern.chat, [1, 'variables', 0, 'ignore_cleanup'], true);
        return;
    }
    toastr.info(
        `Chuẩn bị bắt đầu dọn dẹp biến của lịch sử chat${result === SillyTavern.POPUP_RESULT.CUSTOM1 ? ', tự động tạo bản sao lưu' : ''}...`,
        '[MVU] Tự động dọn dẹp'
    );

    if (result === SillyTavern.POPUP_RESULT.CUSTOM1 || result === 2) {
        try {
            const body = {
                is_group: false,
                avatar_url: SillyTavern.characters[Number(SillyTavern.characterId)]?.avatar,
                file: `${SillyTavern.getCurrentChatId()}.jsonl`,
                exportfilename: `${SillyTavern.getCurrentChatId()}.jsonl`,
                format: 'jsonl',
            };

            const response = await fetch('/api/chats/export', {
                method: 'POST',
                body: JSON.stringify(body),
                headers: SillyTavern.getRequestHeaders(),
            });
            const data = await response.json();
            if (!response.ok) {
                toastr.error(`Xuất lịch sử chat thất bại, hủy dọn dẹp: ${data.message}`, '[MVU] Tự động dọn dẹp');
                return;
            }
            toastr.success(data.message);
            const serialized = data.result;
            const blob = new Blob([serialized], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = body.exportfilename;
            link.click();
            URL.revokeObjectURL(url);
        } catch (error) {
            toastr.error(`Xuất lịch sử chat thất bại, hủy dọn dẹp: ${error}`, '[MVU] Tự động dọn dẹp');
            return;
        }
    }

    const counter = cleanupMessageVariables(
        1, //0 层永不清理，以保证始终有快照能力。
        SillyTavern.chat.length - 1 - store.settings.自动清理变量.要保留变量的最近楼层数,
        store.settings.自动清理变量.快照保留间隔
    );
    if (counter > 0) {
        toastr.info(`Đã dọn dẹp ${counter} tin nhắn trong lịch sử chat cũ`, '[MVU] Tự động dọn dẹp', {
            timeOut: 1000,
        });
    }
}
