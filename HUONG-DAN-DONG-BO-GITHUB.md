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

## Nhiều người cùng chỉnh sửa (dùng chung tài khoản/mật khẩu cũng được)
Hệ thống **gộp thay đổi** thay vì ghi đè cả bản. Khi mở form, trang ghi nhớ "bản gốc" bạn đang sửa; khi bấm **Lưu**, trang gửi cả bản gốc lẫn bản đã sửa, và Apps Script chỉ áp dụng **đúng phần bạn đã sửa** lên bản MỚI NHẤT trên GitHub. Vì vậy người lưu sau không làm mất thay đổi của người lưu trước, dù mở trình chỉnh sửa ở thời điểm khác nhau.

| Tình huống | Kết quả |
|---|---|
| Hai người sửa **hai chỗ khác nhau** (kể cả hai trường khác nhau của cùng một giáo viên, hai câu hỏi khác nhau của cùng một lớp) | Giữ cả hai |
| Hai người cùng **thêm** giáo viên / lớp / phân công | Giữ cả hai |
| Một người sắp xếp lại thứ tự, người kia thêm mới | Giữ thứ tự mới và phần thêm mới |
| Cùng sửa **đúng một ô** thành hai giá trị khác nhau | Riêng ô đó lấy bản của người đang lưu; trang hiện cảnh báo "Cùng sửa một mục: ..." |
| Một người xóa giáo viên/lớp mà người kia vừa sửa mục đó | Mục bị xóa theo người xóa và có cảnh báo |
| Một người xóa giáo viên mà người kia vừa gán giáo viên đó vào lớp | Phân công không còn đối tượng bị bỏ đi và có cảnh báo |
| Hai người bấm lưu sát nhau (GitHub báo có commit chen giữa) | Tự đọc lại và gộp lại, tối đa 4 lần; nếu vẫn bận thì báo "Có nhiều người đang lưu cùng lúc", dữ liệu chưa mất, bấm Lưu lại |

Sau khi lưu, nếu có thay đổi của người khác được gộp vào, form tự làm mới để hiện đủ bản đã gộp (form bị khóa trong lúc lưu 10–30 giây). **Không còn nút/chế độ "Ghi đè"**: máy chủ từ chối mọi yêu cầu lưu không kèm bản gốc.

Lưu ý: ảnh giáo viên của người khác vừa thêm luôn được giữ lại; ảnh chỉ bị xóa khi bản đã gộp không còn giáo viên nào dùng.

## Xử lý sự cố
| Thông báo | Nguyên nhân / cách xử lý |
|---|---|
| `Sai mật khẩu quản trị` | Nhập lại mật khẩu. Sai quá 10 lần sẽ bị khóa 10 phút. |
| `Apps Script chưa được cấu hình GITHUB_TOKEN...` | Chưa làm Bước 3. |
| `GitHub 401` | Token sai hoặc hết hạn → tạo token mới, cập nhật `GITHUB_TOKEN`. |
| `GitHub 403` / `404` | Token thiếu quyền *Contents: Read and write* hoặc chưa chọn đúng repo. |
| `Google Apps Script chưa phải bản mới...` | Chưa dán mã mới hoặc chưa Deploy "Phiên bản mới" (Bước 2 và 5). |
| `...chưa phải bản mới biết gộp thay đổi của nhiều người...` | Apps Script còn là mã cũ. Dán lại `google-apps-script.gs` và Deploy "Phiên bản mới" (Bước 2 và 5). Trang từ chối lưu cho đến khi làm xong để tránh ghi đè dữ liệu người khác. |
| `Trang admin đang chạy bản cũ...` | Trình duyệt còn giữ `app.js` cũ. Nhấn Ctrl + F5 rồi lưu lại. |
| `Nhập sai mật khẩu quá nhiều lần...` | Có người (hoặc chính bạn) nhập sai hơn 10 lần trong 10 phút. Đợi 10 phút. Quản trị viên đã lưu thành công ít nhất một lần trong phiên (tối đa 6 giờ) không bị ảnh hưởng. |
| `Có nhiều người đang lưu cùng lúc...` | Nhiều người bấm lưu sát nhau. Dữ liệu của bạn chưa mất; đợi vài giây rồi bấm Lưu lại. |
| Lưu xong nhưng máy khác chưa thấy | Chờ 1–2 phút để GitHub Pages triển khai, rồi Ctrl + F5. Xem tab **Actions** của repo nếu vẫn chưa thấy. |

Nút **Tải config.js (dự phòng)** vẫn còn để lưu bản sao thủ công khi không đồng bộ được.

## Lưu ý quan trọng
- **Không sửa tay `config.js` trên GitHub** trừ khi cần thiết; nếu sửa thì giữ nguyên định dạng JSON. Lần mở admin kế tiếp hệ thống sẽ đọc lại bản đó.
- Khi làm việc bằng Git trên máy tính, luôn `git pull` trước khi sửa/push để không ghi đè `config.js` và ảnh do admin vừa đồng bộ.
- Ai cũng mở được `admin.html`, nhưng **không lưu được nếu không có mật khẩu**. Trang thống kê vẫn hoạt động như cũ.
