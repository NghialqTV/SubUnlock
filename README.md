# SubUnlock Studio · NghĩaLQ TV

Bản Full Premium Dark Mode có thêm **trang quản trị link bằng giao diện** (`admin.html`) cho GitHub Pages. Giữ nguyên 20 ID/URL mở khóa ban đầu và 14 quảng cáo TikTok trong `data/tiktok_ads.js`. Không cần Node.js, Firebase hay cơ sở dữ liệu.

## 1. Cài đặt lần đầu

Đưa **toàn bộ nội dung bên trong thư mục `SubUnlock-main/`** lên chính repository đang chạy GitHub Pages. Giữ nguyên đường dẫn của các file và thư mục. Đảm bảo có cả các file mới `admin.html`, `admin.css`, `admin.js` và ba file trang công khai đã cập nhật `index.html`, `style.css`, `app.js`.

Trang người dùng: `https://<owner>.github.io/<repository>/?id=hackmenuios`

Trang quản trị: `https://<owner>.github.io/<repository>/admin.html`

Ví dụ nếu repository có tên `SubUnlock` và username là `nghialqtv`, đường dẫn quản trị sẽ là `https://nghialqtv.github.io/SubUnlock/admin.html`. **Nếu repository của bạn đặt tên khác, hãy thay bằng tên thật.**

## 2. Thêm link mới trong giao diện

1. Mở `admin.html` → **Tạo link mới**.
2. Nhập **Tên link**, **ID** (sẽ tạo `?id=...`), **Link đích** (địa chỉ sẽ mở sau khi hoàn thành nhiệm vụ).
3. Chọn nền tảng: **YouTube, TikTok, Telegram, Discord, Facebook, Instagram, Zalo, Tùy chỉnh**. Có thể thêm 1–8 nhiệm vụ cho mỗi link, đổi tên, đổi đường dẫn, đảo thứ tự và xóa nhiệm vụ.
4. Xem bản xem trước ở bên phải. Chọn một trong hai cách cập nhật trang:
   - **Tải `data.js`**: tải file mới về rồi upload **đè** `data.js` tại thư mục gốc của repository. Không thay thế `data/tiktok_ads.js`.
   - **Đăng lên GitHub**: nhập GitHub username, repository, branch, cùng **fine-grained personal access token** có quyền `Contents: Read and write` trong đúng repository. Nhấn **Kiểm tra kết nối**, rồi **Đăng lên GitHub**.
5. Sau khi GitHub Pages triển khai thay đổi, sao chép link chia sẻ bên dưới bản xem trước.

**Quan trọng về bảo mật**: Website GitHub Pages tĩnh không tự có tài khoản admin. Bất kỳ ai biết địa chỉ `/admin.html` đều có thể mở *giao diện chỉnh sửa cục bộ*, nhưng **không thể thay đổi dữ liệu công khai** nếu không có quyền GitHub. Trình quản trị không lưu token vào file, localStorage hay `data.js`. Không chia sẻ token và không đặt token vào mã nguồn. Giới hạn token vào một repository, cấp đúng `Contents: Read and write` và đặt hạn dùng thích hợp. Mỗi lần đăng trực tiếp cần nhập token trong phiên đang mở.

## 3. Quản lý dữ liệu & an toàn

- Trang quản trị mở và giữ nguyên 20 ID cũ cùng URL mở khóa, URL mặc định (`DEFAULT_SUB`, `DEFAULT_TIKTOK`, `DEFAULT_TELE`, `CYBER_MODS_URL`).
- Khi chỉnh sửa một ID cũ, link được cấu hình nhiệm vụ riêng. Những ID chưa được chỉnh vẫn sử dụng 4 nhiệm vụ truyền thống.
- Khi xuất/đăng, hệ thống kiểm tra URL HTTP(S), ID và số lượng nhiệm vụ.
- **Lưu bản nháp** chỉ lưu vào trình duyệt đang mở và có thể khôi phục, **không cập nhật GitHub**.
- Khi đăng trực tiếp, hệ thống đối chiếu nội dung hiện tại của cả `data.js` và `data/tiktok_ads.js` với phiên bản đã tải. Nếu một trong hai file thay đổi từ lúc mở quản trị, hệ thống **cảnh báo và không ghi đè**. Hai file được phát hành trong cùng một commit Git.
- Trang quản trị có thêm mục **Quản lý link quảng cáo** để thêm, sửa, xóa và sắp xếp URL trong `data/tiktok_ads.js`. Khi đăng GitHub, `data.js` và `data/tiktok_ads.js` được cập nhật trong cùng một commit. Có thể tải riêng từng file nếu muốn upload thủ công.

## 4. Trang mở khóa cho khách – HAI LƯỢT QUẢNG CÁO CỐ ĐỊNH

- Giao diện công khai theo mẫu GET KEY AOV: nền đen Dark Mode, logo Liên Quân, thanh tiến độ, các thẻ nhiệm vụ Dark Mode tách biệt bằng khoảng cách, viền và bóng nổi; nút Mở Khóa Link Chính.
- Mặc định có 4 nhiệm vụ theo thứ tự: Đăng Kí Kênh NghĩaLQ TV → Đăng Kí Kênh Cyber Mods → Follow TikTok → Tham Gia Telegram.
- **Quảng cáo lần 1:** nhấn Cyber Mods lần đầu sẽ mở đúng một quảng cáo. Quay lại trang và nhấn Cyber Mods lần nữa sẽ mở trang YouTube của kênh với tham số yêu cầu xác nhận đăng ký.
- Các nhiệm vụ khác mở liên kết tương ứng; quay lại website thì nhiệm vụ được ghi nhận. **Không có quảng cáo chen giữa các nhiệm vụ.**
- **Quảng cáo lần 2:** chỉ xuất hiện khi người dùng đã hoàn thành tất cả nhiệm vụ và nhấn **Mở Khóa Link Chính**. Sau khi xem quảng cáo, người dùng nhấn lại nút để mở link chính. Nếu danh sách quảng cáo trống, website bỏ qua quảng cáo và mở đích trực tiếp.
- Tiến độ được lưu trong `sessionStorage` của tab hiện tại để giữ bước khi quay lại từ nền tảng bên ngoài. Tải lại trang sẽ reset về 0/4; phiên cũng tự reset sau 3 phút kể từ lúc tải trang. Quay lại từ YouTube/TikTok/Telegram trong vòng 3 phút vẫn giữ tiến độ.
- **Quan trọng:** GitHub Pages tĩnh không thể xác minh YouTube đã subscribe, TikTok đã follow hay Telegram đã tham gia. Website chỉ ghi nhận người dùng đã mở liên kết nhiệm vụ và quay lại. Muốn xác thực thật cần API và quyền truy cập phù hợp.
- Một số trình duyệt tích hợp hoặc chế độ riêng tư có thể hạn chế popup, sessionStorage hoặc universal links; không thể cam kết 100% trên mọi phiên bản.

## 5. Tình trạng kiểm thử

Đã kiểm tra cú pháp JavaScript bằng `node --check` cho `app.js`, `data.js`, `data-loader.js`, `tiktok_ads/tiktok-gate.js` và `admin.js`. Chưa đăng GitHub thật và chưa kiểm thử trực tiếp trên thiết bị iOS/Android thực tế. Hãy thử trên trình duyệt điện thoại sau khi GitHub Pages triển khai; popup có thể bị chặn tùy cài đặt trình duyệt, khi đó website dùng điều hướng cùng tab làm phương án dự phòng.

## 6. Cập nhật bản GET KEY AOV – hai lượt quảng cáo

- `index.html`: bố cục GET KEY AOV và danh sách nhiệm vụ dạng hàng.
- `style.css`: giao diện Dark Mode đen/xám, thẻ nhiệm vụ tách biệt, màu hoàn thành xanh lá, thanh tiến độ xanh dương.
- `app.js`: xử lý nhiệm vụ tuần tự, quảng cáo lần 1 tại Cyber Mods, quảng cáo lần 2 tại nút mở khóa; mở YouTube bằng tab ngoài và thêm `sub_confirmation=1` cho kênh Cyber Mods.
- `data.js`: cấu hình link nhiệm vụ và link mở khóa; `data/tiktok_ads.js`: danh sách link quảng cáo được chỉnh trong Admin.
- Giải nén ZIP và upload toàn bộ nội dung `SubUnlock-main/` lên GitHub Pages, ghi đè các file tương ứng.
- Nếu website vẫn chạy phiên bản cũ, kiểm tra GitHub Pages đã triển khai và làm mới cache trình duyệt.


## Bản vá an toàn dữ liệu (20/11/2026)
- Admin tự lưu bản nháp vào IndexedDB (không phụ thuộc giới hạn localStorage nhỏ); có nút khôi phục sau khi tải lại.
- Chặn ghi đè nếu dữ liệu GitHub khác với bản đã tải, hoặc không tải được bản gốc.
- Cảnh báo giới hạn GitHub Contents API ~1 MB cho một file; không tuyên bố hỗ trợ dữ liệu vô hạn.
- Giữ nguyên toàn bộ link hiện tại và không lưu GitHub token vào bất kỳ file nào.
- Nên thường xuyên xuất data.js để có bản sao ngoài trình duyệt; IndexedDB vẫn có thể bị xóa khi xóa dữ liệu website.

## Dữ liệu lớn (sharded data)

Phiên bản này tải `data/manifest.json` và các file `data/part-00001.json`, ...; nếu chưa có manifest, trang vẫn sử dụng `data.js` cũ. Admin đăng nhiều file trong **một Git commit nguyên tử** thông qua Git Data API; tránh lỗi giới hạn 1 MB/file của Contents API. Mỗi phần dưới khoảng 750 KB. Trước lần đăng, hãy nhấn **Kiểm tra kết nối** để ghi nhận SHA manifest hiện tại; sau mỗi lần đăng hãy tải lại trang và kiểm tra kết nối lại. Chỉ dùng một admin tại một thời điểm; GitHub từ chối cập nhật non-fast-forward nếu có thay đổi đồng thời.

**Triển khai:** Upload tất cả file mã nguồn mới (đặc biệt `data-loader.js`, `admin.js`, `admin.html`, `index.html` và `data.js`) lên GitHub trước; sau đó vào admin, kiểm tra kết nối rồi đăng. Không đặt GitHub token vào repository hoặc trong các file JS. Dữ liệu phân mảnh được tải song song khi mở website; rất nhiều file có thể ảnh hưởng tốc độ tải. Nên sao lưu repository trước khi dùng.


## Bản cập nhật Admin và quảng cáo (04/12/2026)
- Admin có trình quản lý URL quảng cáo: thêm, sửa, xóa, đổi thứ tự; hỗ trợ tải riêng `data.js` và `tiktok_ads.js`.
- Đăng GitHub tạo một commit chứa đồng thời `data.js` và `data/tiktok_ads.js`; kiểm tra cả hai file trước khi ghi để tránh ghi đè thay đổi từ xa.
- Bộ chọn quảng cáo không tự mở cửa sổ; `app.js` là nơi duy nhất điều hướng quảng cáo, tránh một lần nhấn mở hai quảng cáo.
- Cyber Mods: lần nhấn đầu mở quảng cáo; lần nhấn thứ hai mở YouTube với `sub_confirmation=1`. Nếu trình duyệt chặn tab mới, liên kết dùng tab hiện tại làm dự phòng.
- Đã kiểm tra cú pháp JavaScript; vẫn cần kiểm thử thực tế trên nhiều trình duyệt Android/iOS sau khi triển khai.
