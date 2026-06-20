# Cách thức gửi yêu cầu (Request Method)

## Sự khác biệt giữa các cách gửi yêu cầu là gì?

### Gửi tuần tự, thử lại khi thất bại

Cách gửi yêu cầu này tương tự như khi bạn không hài lòng với cốt truyện và yêu cầu AI tạo lại:

- Gửi một yêu cầu duy nhất tới AI.
- Nếu phản hồi của AI có chứa lệnh cập nhật biến, hệ thống sẽ tiến hành cập nhật biến.
- Nếu không có, hệ thống sẽ tiếp tục thử gửi yêu cầu khác cho đến khi đạt "Số lần yêu cầu" tối đa được thiết lập.

### Gửi đồng thời nhiều yêu cầu

Cách thức này sẽ **gửi đồng thời số lượng yêu cầu được chỉ định tới AI**:

- Gửi đồng thời "Số lần yêu cầu" tới AI.
- Chỉ cần một trong số các phản hồi của AI chứa lệnh cập nhật biến, hệ thống sẽ dùng phản hồi đó để cập nhật và ngay lập tức hủy các yêu cầu chưa hoàn thành khác.

Nói cách khác, phương pháp này giúp bạn tiết kiệm thời gian chờ đợi.

Tuy nhiên, việc gửi nhiều yêu cầu đồng thời rõ ràng sẽ tiêu tốn thêm token. Vì vậy, đối với các mô hình hỗ trợ tính năng tính phí cache token (như Claude), bạn có thể sử dụng phương thức yêu cầu dưới đây:

### Gửi trước một lần, nếu thất bại mới gửi đồng thời nhiều lần

Đúng như tên gọi, hệ thống sẽ gửi trước một yêu cầu tới AI. Nếu thất bại (không tìm thấy lệnh cập nhật biến), hệ thống mới gửi đồng thời các yêu cầu còn lại.

## Khi nào nên sử dụng gửi đồng thời?

Nếu nhà cung cấp mô hình của bạn có giới hạn số yêu cầu mỗi phút (RPM) đủ cao, chúng tôi khuyên bạn nên sử dụng "Gửi đồng thời nhiều yêu cầu" hoặc "Gửi trước một lần, nếu thất bại mới gửi đồng thời nhiều lần".

## Gửi đồng thời có gây lãng phí nhiều token không?

Thực tế, dù là "Gửi đồng thời nhiều yêu cầu" hay "Gửi trước một lần, nếu thất bại mới gửi đồng thời nhiều lần" thì nhìn chung cũng không gây lãng phí nhiều token, vì quá trình phân tích bằng mô hình phụ chỉ sử dụng các prompt sau:

- Các mục Lorebook có tên chứa `[mvu_update]`
- Các mục Lorebook không chứa cả `[mvu_plot]` lẫn `[mvu_update]`
- **Chỉ 2 tin nhắn cuối cùng** trong lịch sử trò chuyện
- (Nếu tích chọn "Gửi preset") Các prompt trong preset hiện tại

Khi chơi trên SillyTavern, phần tiêu tốn nhiều token nhất là toàn bộ lịch sử tin nhắn của bạn. Trong khi đó, việc phân tích bằng mô hình phụ chỉ sử dụng 2 tin nhắn cuối cùng. Do đó, miễn là tác giả thẻ nhân vật thiết kế Lorebook hợp lý, việc gửi yêu cầu hàng loạt sẽ không gây lãng phí quá nhiều token.
