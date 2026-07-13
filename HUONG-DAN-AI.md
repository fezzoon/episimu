# HUONG-DAN-AI — Bối cảnh dự án "Mô phỏng dịch tễ"

> Đính kèm file này vào BẤT KỲ chat mới hoặc Project nào liên quan đến dự án
> này — cùng với 1-2 file khác tuỳ việc cần làm (xem bảng ở cuối). File này
> đủ để một AI (hoặc người) chưa từng thấy các cuộc trò chuyện trước đó vẫn
> hiểu đúng bối cảnh và làm việc nhất quán với phần đã có.

## 1. Dự án là gì

Trang web mô phỏng tương tác các khái niệm dịch tễ học, giúp sinh viên học
qua trực quan hóa thay vì chỉ đọc công thức. Đối tượng hiện tại: sinh viên
Y khoa & Y tế công cộng năm nhất. Định hướng phát triển sâu hơn: học viên
thạc sĩ Y tế công cộng (các khái niệm nhân quả nâng cao — DID, RDD, PSM, IV).

Dự án do một nhà nghiên cứu dịch tễ học/giảng viên phụ trách — ưu tiên
**tính chính xác phương pháp luận, tư duy hệ thống, và giải pháp gọn nhẹ
phù hợp bối cảnh nguồn lực hạn chế** (không phụ thuộc hạ tầng phức tạp,
không cần server để chạy, chi phí vận hành gần bằng 0).

## 2. Trạng thái kỹ thuật hiện tại

- 1 trang web tĩnh (HTML/CSS/JS thuần), **không build step bắt buộc, không
  thư viện/CDN ngoài, không ES modules.** Hai cách chạy: (A) chạy `python3
  build.py` rồi mở `dist/mo-phong-dich-te.html` — bản gộp 1-file, double-click
  chạy ngay, kể cả offline; (B) bản tách file chạy qua máy chủ tĩnh
  (`python3 -m http.server`) khi đang phát triển. Bản tách mở trực tiếp bằng
  `file://` có thể bị trình duyệt chặn nạp module — khi đó trang tự hiện hướng
  dẫn, không im lặng.
- Kiến trúc "manifest + module đăng ký": `manifest.js` là nguồn chân lý duy
  nhất liệt kê id các module cần nạp; loader trong `core/shell.js` tự tạo thẻ
  script nạp từng `modules/<id>.js`; mỗi module tự đăng ký bằng
  `EPI_MODULES.push({...})`. Sidebar liệt kê module theo nhóm; chọn 1 module →
  khu vực chính hiển thị mô phỏng. Thứ tự trong manifest = thứ tự hiển thị.
- Có lớp bảo vệ toàn vẹn theo CHẾ ĐỘ KÉP. Khi khởi động, `validateModules()`
  kiểm tra mọi module (id trùng, id sai định dạng, group không hợp lệ, thiếu
  trường bắt buộc, status lạ) VÀ đối chiếu 2 chiều với manifest (khai báo
  nhưng thiếu file / id trong file không khớp tên manifest / module chạy nhưng
  ngoài manifest). Lúc học: module hỏng bị LOẠI, các module tốt vẫn chạy —
  không trắng trang; dải cảnh báo nhỏ báo số module bị bỏ qua. Thêm `?dev` vào
  URL để xem chi tiết từng lỗi khi soạn module. `render()` bọc try/catch nên
  một module lỗi lúc chạy không làm chết cả trang.
- Cấu trúc file: xem `README.md` (dành cho việc chạy/build). File này tập
  trung vào bối cảnh và quy trình làm việc, không lặp lại chi tiết đó.
- Có `build.py` để gộp toàn bộ thành 1 file HTML duy nhất khi cần (email,
  nhúng LMS) — chạy `python3 build.py`, không cần sửa gì trong script đó.

## 3. Lộ trình khái niệm theo 9 nhóm (EPI_GROUPS)

Trạng thái: ✅ ready · 🚧 draft (đã có khung, đang xây) · ⬜ planned (chưa có file)

**measurement — Đo lường dịch tễ cơ bản**
⬜ Tỷ lệ mới mắc vs hiện mắc · ⬜ Person-time · ⬜ Tảng băng bệnh tật ·
⬜ Chuẩn hóa tỷ lệ theo tuổi

**design — Thiết kế nghiên cứu**
⬜ Kim tự tháp bằng chứng · ⬜ Cohort/Case-control/Cross-sectional ·
⬜ RCT (allocation/concealment/blinding) · ⬜ Cụm & stepped-wedge ·
⬜ Case-crossover/nested case-control/case-cohort

**association — Đo lường kết hợp & tác động**
✅ `two-by-two-measures` (RR/OR/RD/NNT) · ⬜ RR vs OR theo baseline risk ·
⬜ Attributable risk / PAF

**bias — Sai số hệ thống & nhiễu**
🚧 `dag-confounder-intro` (DAG builder) · ⬜ Nhiễu vs biến điều biến ·
⬜ Collider bias/Berkson's bias · ⬜ Selection & information bias ·
⬜ Regression to the mean

**causal — Suy luận nhân quả nâng cao** *(ưu tiên khi mở rộng lên bậc thạc sĩ)*
⬜ Khung phản thực/potential outcomes · ⬜ DID — parallel trends ·
⬜ RDD · ⬜ Propensity score matching · ⬜ Instrumental variable

**screening — Sàng lọc & xét nghiệm chẩn đoán**
✅ `ppv-npv-prevalence` · ⬜ Confusion matrix Se/Sp · ⬜ ROC curve ·
⬜ Lead time / length time bias

**outbreak — Điều tra dịch bệnh & mô hình lây truyền**
⬜ Epidemic curve (3 dạng) · ⬜ Time-place-person · ⬜ R0 & herd immunity

**survival — Phân tích sống còn**
🚧 `kaplan-meier-censoring` · ⬜ Hazard ratio theo thời gian ·
⬜ Dữ liệu đa cấp (nested/hierarchical)

**inference — Nền tảng thống kê suy luận**
⬜ Khoảng tin cậy (mô phỏng lấy mẫu lặp lại) · ⬜ P-value & phân phối null ·
⬜ Sample size/power

## 4. Quy tắc bắt buộc khi chỉnh sửa (bài học đã rút ra thực tế)

- Trong `render(root)` của mọi module: dùng `root.querySelector`/
  `querySelectorAll`, **không** dùng `document.getElementById` — tránh
  xung đột id giữa các module.
- **Không viết ký tự comment JS lồng nhau** (một dòng chứa cả mở và đóng
  comment) — JS không hỗ trợ nested comment, sẽ đóng comment sớm và biến
  phần còn lại thành code thật, gây lỗi cú pháp. (Đã gặp lỗi này thật.)
- **Không viết chữ `<script>` hoặc `</script>` dạng văn bản thuần bên
  trong comment/chuỗi của bất kỳ file `.js` nào** — khi `build.py` nhúng
  file đó vào một thẻ `<script>` HTML thật, trình duyệt sẽ hiểu nhầm là
  thẻ đóng và cắt đứt script giữa chừng. (Đã gặp lỗi này thật — mô tả thẻ
  script bằng lời thay vì viết nguyên cú pháp.)
- Tái dùng class CSS dùng chung trong `core/styles.css` (danh sách đầy đủ
  nằm trong `module-template.js`) thay vì tự viết CSS mới trùng lặp.
- **Khối intro (BẮT BUỘC):** mỗi module phải có trường `intro` gồm 4 phần
  (plain/why/example/howto) viết cho người CHƯA học dịch tễ — ngôn ngữ đời
  thường, không công thức ở phần intro, có ví dụ thực tế dễ hình dung. shell.js
  tự render khối này phía trên mô phỏng. Phần `render()` mới trình bày kỹ thuật
  (công thức, số liệu). Xem trường intro trong `module-template.js`.
- **Font tiếng Việt:** KHÔNG dùng `--font-mono` cho bất kỳ text tiếng Việt có
  dấu nào (nhãn, tiêu đề, câu diễn giải, kể cả chuỗi trộn số+chữ như "5,0
  năm") — font monospace thiếu glyph tổ hợp tiếng Việt, gây tách dấu ("kế´t",
  "SẮP CÓ" giãn). Dùng `--font-body`/`--font-label`. `--font-mono` chỉ cho số
  thuần và ký hiệu công thức. Nhãn hoa kiểu eyebrow: dùng class `.panel-eyebrow`
  có sẵn. (Đã gặp lỗi này thật khi hiển thị trên máy render thiếu font mono-VN.)
- **Trước khi báo "đã xong"**: kiểm tra cú pháp bằng `node --check <file>.js`
  cho mọi file `.js` vừa sửa; nếu sửa `.html`, kiểm tra thẻ mở/đóng cân bằng.
  Nếu có thể, viết một test nhỏ (jsdom hoặc tính tay đối chiếu số liệu) —
  đây là chuẩn đã áp dụng cho toàn bộ module hiện có, không nên hạ chuẩn.
  Khi test bằng jsdom: assert trên phần tử DOM thật (querySelector), KHÔNG
  dùng `body.textContent.includes(...)` — vì mã nguồn nhúng trong thẻ `<script>`
  cũng nằm trong textContent và gây dương tính giả (đã gặp lỗi này thật).
- Không tự ý đổi ngôn ngữ giao diện (tiếng Việt, thuật ngữ chuyên ngành có
  thể kèm tiếng Anh trong ngoặc) trừ khi được yêu cầu.

## 5. Đính kèm file nào cho từng loại việc

| Việc cần làm | File cần đính kèm |
|---|---|
| Thêm 1 khái niệm/module mới | `HUONG-DAN-AI.md` + `module-template.js` + `manifest.js` |
| Sửa nội dung/logic 1 module có sẵn | `HUONG-DAN-AI.md` + file module đó (vd `modules/ppv-npv-prevalence.js`) |
| Đổi màu sắc/font/bố cục dùng chung | `HUONG-DAN-AI.md` + `core/styles.css` |
| Đổi cách điều hướng/sidebar/routing/validation | `HUONG-DAN-AI.md` + `core/shell.js` |
| Thêm nhóm khái niệm mới (ngoài 9 nhóm) | `HUONG-DAN-AI.md` + `core/shell.js` |
| Đổi bố cục khung trang | `HUONG-DAN-AI.md` + `index.html` |
| Rà soát/tái cấu trúc toàn bộ | `HUONG-DAN-AI.md` + toàn bộ project (file zip) |
| Không chắc cần file nào | Chỉ đính kèm `HUONG-DAN-AI.md`, mô tả việc cần làm — AI sẽ tự đề nghị |

Ghi chú: thêm module KHÔNG còn phải sửa `index.html`. AI trả về file
`modules/<id>.js` mới; người dùng lưu file đó và thêm `'<id>'` vào `manifest.js`
(đính kèm manifest để AI chỉ đúng vị trí chèn theo thứ tự bài học).

## 6. Câu lệnh mở đầu gợi ý (copy-paste)

Thêm module mới:
> Đính kèm: HUONG-DAN-AI.md + module-template.js + manifest.js.
> Thêm module mô phỏng cho khái niệm "[tên khái niệm]" vào nhóm "[id nhóm]".
> Trả về file modules/[id].js hoàn chỉnh và cho biết cần thêm dòng nào vào manifest.js.

Sửa giao diện chung:
> Đính kèm: HUONG-DAN-AI.md + core/styles.css.
> [Mô tả thay đổi giao diện muốn thực hiện]

Sửa 1 module có sẵn:
> Đính kèm: HUONG-DAN-AI.md + modules/[ten-file].js.
> [Mô tả thay đổi]
