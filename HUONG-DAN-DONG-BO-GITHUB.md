# Hướng dẫn: đồng bộ thông tin từ trang admin lên GitHub tự động

Từ phiên bản này, khi bấm **Lưu & đồng bộ GitHub** ở `admin.html`, hệ thống tự:

1. Ghi lại `config.js` (giáo viên, lớp, câu hỏi khảo sát...) lên GitHub.
2. Lưu ảnh giáo viên thành file `images/gv-xxxx.jpg` trên GitHub (xóa ảnh cũ không còn dùng).
3. Tạo **1 commit duy nhất** có ghi tên người sửa, ví dụ: `Cập nhật cấu hình từ trang admin (Cô Hà)`.
4. GitHub Pages tự cập nhật sau khoảng 1–2 phút → mọi máy mở link phụ huynh đều thấy thay đổi.

Cách hoạt động: trình duyệt gửi dữ liệu tới Google Apps Script (cùng Web App đang nhận phiếu khảo sát). Script kiểm tra mật khẩu rồi dùng **GitHub token lưu kín trong Script properties** để commit. Token không nằm trong mã nguồn trang web nên không bị lộ.

## Cài đặt một lần (người quản trị làm)

### Bước 1. Tạo GitHub token
1. Đăng nhập GitHub bằng tài khoản có quyền ghi vào repo `phieu-khao-sat-giao-vien`.
2. Vào **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
3. Điền:
   - **Resource owner:** tài khoản/tổ chức sở hữu repo (`ischoolquangtri`).
   - **Expiration:** chọn thời hạn dài nhất có thể (ghi lại ngày hết hạn để gia hạn).
   - **Repository access:** *Only select repositories* → chọn `phieu-khao-sat-giao-vien`.
   - **Permissions → Repository permissions → Contents:** `Read and write`.
4. Bấm **Generate token** và copy chuỗi `github_pat_...` (chỉ hiện một lần).

### Bước 2. Cập nhật mã Apps Script
1. Mở dự án Apps Script của Webhook (dự án đang cho ra link `/exec`).
2. Xóa toàn bộ mã trong `Code.gs`, dán toàn bộ nội dung file `google-apps-script.gs` mới, bấm **Ctrl + S**.

### Bước 3. Khai báo Script properties
Bấm biểu tượng bánh răng **Project Settings → Script properties → Add script property**:

| Property | Giá trị | Bắt buộc |
|---|---|---|
| `GITHUB_TOKEN` | token vừa tạo (`github_pat_...`) | Có |
| `ADMIN_PASSWORDS` | mật khẩu quản trị, nhiều mật khẩu cách nhau bằng dấu phẩy, ví dụ `matkhau1,matkhau2` | Có |
| `GITHUB_OWNER` | mặc định `ischoolquangtri` | Không |
| `GITHUB_REPO` | mặc định `phieu-khao-sat-giao-vien` | Không |
| `GITHUB_BRANCH` | mặc định `main` | Không |

Có thể cấp mỗi người một mật khẩu riêng; muốn thu hồi quyền của ai thì xóa mật khẩu đó khỏi `ADMIN_PASSWORDS`.

### Bước 4. Cấp quyền và kiểm tra kết nối
1. Trong trình soạn thảo, chọn hàm **`kiemTraKetNoiGitHub`** → bấm **Chạy**.
2. Khi Google hỏi quyền (gọi dịch vụ bên ngoài), bấm **Xem lại quyền → chọn tài khoản → Nâng cao → Đi tới ... → Cho phép**.
3. Xem **Nhật ký thực thi**: phải có dòng `OK: đọc được config.js từ GitHub ...`. Nếu báo lỗi `GitHub 401/403/404` thì kiểm tra lại token, quyền Contents và tên repo.

### Bước 5. Triển khai phiên bản mới (giữ nguyên link /exec)
**Triển khai (Deploy) → Quản lý bản triển khai (Manage deployments) → biểu tượng bút chì → Phiên bản (Version): Phiên bản mới (New version) → Triển khai.**

Không chọn "Triển khai mới", vì link `/exec` sẽ đổi và phải sửa lại `config.js`.

### Bước 6. Đưa mã nguồn mới lên GitHub (làm thủ công lần cuối)
Commit và push các file: `index.html`, `admin.html`, `app.js`, `config.js`, `styles.css`, `google-apps-script.gs`. Từ đó về sau, mọi thay đổi giáo viên/ảnh/câu hỏi làm trên `admin.html` là đủ.

## Cách dùng hằng ngày (cho những người chỉnh sửa)
1. Mở `https://ischoolquangtri.github.io/phieu-khao-sat-giao-vien/admin.html`, bấm nút quản lý thông tin giáo viên.
2. Nhập **Tên người chỉnh sửa** và **Mật khẩu quản trị** (tên được ghi vào lịch sử commit).
3. Chỉnh giáo viên, tải ảnh, sửa câu hỏi...
4. Bấm **Lưu & đồng bộ GitHub**, đợi 10–30 giây đến khi có thông báo thành công.
5. Mở link phụ huynh trên máy khác sau 1–2 phút (nếu chưa thấy, nhấn Ctrl + F5).

## Nhiều người cùng chỉnh sửa
- Mỗi lần mở cửa sổ quản lý, hệ thống tự tải **bản mới nhất từ GitHub**, nên không bị mất thay đổi của người khác.
- Nếu hai người cùng mở rồi lưu lần lượt, người lưu sau sẽ nhận cảnh báo *"Có người khác vừa lưu thay đổi mới hơn"* kèm tên người đó. Chọn **Hủy** rồi bấm **Tải lại bản mới nhất** để chỉnh lại trên nền bản mới, hoặc chọn **OK** để ghi đè.
- Để tránh xung đột: mở – sửa – lưu trong một lượt, không để cửa sổ mở quá lâu.

## Xử lý sự cố
| Thông báo | Nguyên nhân / cách xử lý |
|---|---|
| `Sai mật khẩu quản trị` | Nhập lại mật khẩu. Sai quá 10 lần sẽ bị khóa 10 phút. |
| `Apps Script chưa được cấu hình GITHUB_TOKEN...` | Chưa làm Bước 3. |
| `GitHub 401` | Token sai hoặc hết hạn → tạo token mới, cập nhật `GITHUB_TOKEN`. |
| `GitHub 403` / `404` | Token thiếu quyền *Contents: Read and write* hoặc chưa chọn đúng repo. |
| `Google Apps Script chưa phải bản mới...` | Chưa dán mã mới hoặc chưa Deploy "Phiên bản mới" (Bước 2 và 5). |
| Lưu xong nhưng máy khác chưa thấy | Chờ 1–2 phút để GitHub Pages triển khai, rồi Ctrl + F5. Xem tab **Actions** của repo nếu vẫn chưa thấy. |

Nút **Tải config.js (dự phòng)** vẫn còn để lưu bản sao thủ công khi không đồng bộ được.

## Lưu ý quan trọng
- **Không sửa tay `config.js` trên GitHub** trừ khi cần thiết; nếu sửa thì giữ nguyên định dạng JSON. Lần mở admin kế tiếp hệ thống sẽ đọc lại bản đó.
- Khi làm việc bằng Git trên máy tính, luôn `git pull` trước khi sửa/push để không ghi đè `config.js` và ảnh do admin vừa đồng bộ.
- Ai cũng mở được `admin.html`, nhưng **không lưu được nếu không có mật khẩu**. Trang thống kê vẫn hoạt động như cũ.
