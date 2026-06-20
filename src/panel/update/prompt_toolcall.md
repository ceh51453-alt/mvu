# Định dạng phản hồi

Kiểm soát các yêu cầu về khả năng của nhà cung cấp API đối với mô hình phụ, cũng như độ ổn định của kết quả cập nhật biến.

- **Tin nhắn trò chuyện**: Khả năng tương thích tốt nhất, không yêu cầu nhà cung cấp hỗ trợ thêm tính năng nâng cao. Độ ổn định phụ thuộc vào việc mô hình có thể xuất đúng định dạng theo prompt hay không.
- **Gọi công cụ (Tool Call)**: Yêu cầu nhà cung cấp hỗ trợ tools/function calling. Thông thường sẽ giảm thiểu sự can thiệp của nội dung hội thoại, nhưng các mô hình hoặc proxy ngược không hỗ trợ gọi công cụ sẽ báo lỗi hoặc bị suy giảm hiệu năng.
- **Đầu ra định dạng (Structured Output)**: Yêu cầu nhà cung cấp hỗ trợ `response_format.json_schema` tương thích với OpenAI. Thường là lựa chọn tối ưu nhất cho việc cập nhật biến dạng JsonPatch, vì kết quả trả về sẽ bị ràng buộc thành một cấu trúc JSON chuẩn.

Nếu nhà cung cấp API của bạn hỗ trợ rõ ràng `response_format.json_schema`, hãy ưu tiên dùng **Đầu ra định dạng**. Nếu không hỗ trợ, hãy đổi sang **Tin nhắn trò chuyện**; nếu nhà cung cấp hỗ trợ tools/function calling, bạn cũng có thể thử **Gọi công cụ**.
