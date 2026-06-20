# Cách cập nhật biến

Để giúp mô hình tập trung hơn vào cốt truyện (plot), bạn có thể lựa chọn cách thức cập nhật biến.

## Theo đầu ra của AI

Các mục Lorebook (Thế giới thư) sẽ được gửi cho AI theo logic thông thường của SillyTavern. Do đó, AI sẽ tự động phân tích và đưa ra các lệnh cập nhật biến ngay trong nội dung phản hồi của mình, từ đó tiến hành cập nhật biến.

## Phân tích mô hình phụ (Extra Model)

Cách cập nhật này chia nhỏ yêu cầu AI thành hai bước: Đầu tiên, một AI chuyên trách sẽ xuất nội dung câu chuyện (plot), sau đó một AI phụ khác sẽ chuyên phân tích nội dung đó để cập nhật biến.

Để thực hiện chia nhỏ này, các mục Lorebook sẽ được lọc trước khi gửi cho AI theo logic chuẩn:

- Các mục có tên chứa `[mvu_plot]` sẽ chỉ được gửi cho AI viết cốt truyện;
- Các mục có tên chứa `[mvu_update]` sẽ chỉ được gửi cho AI phân tích cập nhật biến;
- Các mục không chứa `[mvu_plot]` cũng như `[mvu_update]` sẽ được gửi cho cả hai AI.

Như bạn thấy, điều này yêu cầu Lorebook của thẻ nhân vật MVU phải được điều chỉnh bằng cách thêm tiền tố tương ứng `[mvu_plot]` hoặc `[mvu_update]` vào tên các mục.

Thẻ nhân vật được làm theo [Hướng dẫn MVU](https://stagedog.github.io/络络/教程/手写mvu变量卡/) mới nhất sẽ tự động tương thích với phương thức Phân tích mô hình phụ này. Bạn cũng có thể đọc hướng dẫn đó để điều chỉnh lại cho các thẻ nhân vật cũ.
