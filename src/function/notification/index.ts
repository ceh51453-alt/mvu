import { useDataStore } from '@/store';

function notify(title: string, message: string) {
    toastr.success(message, title, { timeOut: 10000 });
}

export function initNotification() {
    const store = useDataStore();

    if (store.settings.internal.已提醒更新了配置界面 === false) {
        notify(
            '[MVU] Đã cập nhật giao diện cấu hình độc lập',
            'Giao diện cấu hình nằm ở bảng Tiện ích mở rộng của SillyTavern - ngay bên dưới mục "Biểu thức chính quy (Regex)". Vui lòng mở ra để xem các tính năng mới hoặc tùy chỉnh cấu hình.'
        );
        store.settings.internal.已提醒更新了配置界面 = true;
    }
    if (store.settings.internal.已提醒自动清理旧变量功能 === false) {
        notify(
            '[MVU] Đã cập nhật tính năng tự động dọn dẹp biến cũ',
            'MVU hiện có thể tự động dọn dẹp các biến cũ để giảm dung lượng file chat; điều này sẽ không ảnh hưởng đến việc bạn quay lại chơi ở các tầng trước; kích hoạt trong cài đặt "Tự động dọn dẹp biến" để sử dụng.'
        );
        store.settings.internal.已提醒自动清理旧变量功能 = true;
    }
    if (store.settings.internal.已提醒更新了API温度等配置 === false) {
        notify(
            '[MVU] Đã cập nhật thêm cấu hình API tùy chỉnh',
            'MVU hiện đã có thể tùy chỉnh Nhiệt độ (Temperature), Phạt tần suất, Phạt hiện diện, Token phản hồi tối đa cho API; yêu cầu phiên bản TavernHelper >= 4.0.14.'
        );
        store.settings.internal.已提醒更新了API温度等配置 = true;
    }

    if (store.settings.internal.已默认开启自动清理旧变量功能 === false) {
        notify(
            '[MVU] Đã cập nhật cấu hình tự động dọn dẹp',
            'MVU hiện sẽ tự động dọn dẹp thông tin biến ở các tầng cũ hơn để giảm dung lượng file chat.'
        );
        store.settings.internal.已默认开启自动清理旧变量功能 = true;
        store.settings.自动清理变量.启用 = true;
    }

    if (store.settings.internal.已提醒内置破限 === false) {
        notify(
            '[MVU] Đã tích hợp Jailbreak sẵn',
            'Hiện tại, đối với phân tích mô hình phụ, nếu bỏ chọn "Gửi preset", hệ thống sẽ sử dụng prompt Jailbreak tích hợp sẵn — vừa tránh nhiệm vụ viết truyện vừa tránh việc AI từ chối/xin lỗi.'
        );
        store.settings.internal.已提醒内置破限 = true;
    }

    if (store.settings.internal.已提醒额外模型同时请求 === false) {
        notify(
            '[MVU] Đã hỗ trợ gửi đồng thời nhiều yêu cầu cập nhật biến',
            'Hiện tại, bạn có thể lựa chọn nó trong "Phương thức cập nhật biến - Chiến thuật yêu cầu - Cách thức gửi yêu cầu" để tăng tỷ lệ thành công khi phân tích mô hình phụ và tiết kiệm thời gian.'
        );
        store.settings.internal.已提醒额外模型同时请求 = true;
    }

    if (store.settings.通知.MVU框架加载成功) {
        toastr.info(
            `Thông tin Build: ${__BUILD_DATE__ ?? 'Unknown'} (${__COMMIT_ID__ ?? 'Unknown'})`,
            '[MVU] Tải tập lệnh thành công'
        );
    }

    return () => {};
}
