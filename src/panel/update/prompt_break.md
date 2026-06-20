# Phương án Jailbreak (Phá giới hạn)

## Sử dụng Jailbreak tích hợp sẵn

AI phụ trách cập nhật biến sẽ sử dụng prompt Jailbreak tích hợp sẵn của MVU.

Cảm ơn bạn @离 đã cung cấp prompt Jailbreak này. Hướng tới chính là Gemini/Claude, nhưng cũng có tác dụng nhất định đối với các mô hình khác.

## Sử dụng Preset hiện tại

AI phụ trách cập nhật biến sẽ nhận được các prompt từ preset hiện tại của bạn và bị chi phối bởi cấu hình Jailbreak của preset đó.

Tuy nhiên, do preset thường quy định các nhiệm vụ viết truyện, AI phụ trách cập nhật biến có thể sẽ chọn viết tiếp cốt truyện thay vì trực tiếp cập nhật biến. Điều này dẫn đến việc AI vừa viết tiếp cốt truyện vừa phân tích biến — kết quả cập nhật biến khi đó thực chất thuộc về cốt truyện của tương lai, không khớp với câu thoại phản hồi hiện tại.

## Sử dụng Preset khác

AI phụ trách cập nhật biến sẽ nhận được thứ tự prompt và nội dung các mục từ preset đã lưu mà bạn chỉ định.

Chế độ này không chuyển đổi preset đang hoạt động trong SillyTavern, do đó tránh được các chi phí kết nối, callback và tải lại lịch sử chat do chuyển đổi preset gây ra.

Cần lưu ý:

- Dữ liệu được đọc ở đây là "nội dung preset đã lưu", không phải là các chỉnh sửa tạm thời chưa được lưu (`in_use`) trên bảng điều khiển hiện tại.
- Biểu thức chính quy (regex) vẫn sử dụng regex của môi trường hiện tại, không chuyển sang regex của preset đích.
- Nếu bạn chọn nguồn mô hình là "Tự định nghĩa", các tham số yêu cầu tùy chỉnh như địa chỉ API, tên mô hình và nhiệt độ vẫn sẽ tuân theo cấu hình mô hình phụ trong bảng điều khiển MVU.
- Ở đây chỉ áp dụng các prompt của preset đó. Nếu preset đó chứa các script tùy chỉnh bổ sung, chúng sẽ không có hiệu lực. Các cấu hình liên quan đến API trong preset đó cũng sẽ không có hiệu lực.
