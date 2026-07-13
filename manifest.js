/* =====================================================================
   MANIFEST — danh sách module của "Mô phỏng dịch tễ"
   =====================================================================
   Đây là NGUỒN CHÂN LÝ DUY NHẤT về việc module nào được nạp vào trang.

   THÊM MỘT MODULE MỚI = đúng 2 bước, cả hai đều chỉ là khai báo:
     1) Tạo file  modules/[id].js  (theo module-template.js)
     2) Thêm '[id]' vào mảng EPI_MANIFEST bên dưới
   KHÔNG cần sửa index.html, KHÔNG cần sửa core/shell.js.

   Quy ước bắt buộc: tên file phải là "[id].js", và chuỗi trong mảng dưới
   đây phải đúng bằng [id] đó (không kèm đuôi .js, không kèm "modules/").
   Ví dụ: file modules/incidence-prevalence.js  →  thêm 'incidence-prevalence'.

   Nếu tên trong manifest và id khai báo trong file không khớp, hoặc thêm
   vào manifest mà quên tạo file (và ngược lại), hệ thống sẽ báo ngay trên
   trang (rõ nhất khi mở kèm ?dev). Nhờ vậy không còn "module tàng hình".

   Thứ tự các phần tử trong mảng = thứ tự nạp = thứ tự hiển thị trong cùng
   một nhóm trên sidebar. Sắp xếp theo trình tự sư phạm mong muốn.
   ===================================================================== */
window.EPI_MANIFEST = [
  'incidence-prevalence',
  'study-design-direction',
  'ppv-npv-prevalence',
  'sensitivity-specificity',
  'two-by-two-measures',
  'number-needed-to-treat',
  'rr-vs-or',
  'potential-outcomes',
  'dag-confounder-intro',
  'confounding-vs-emm',
  'collider-bias',
  'selection-information-bias',
  'regression-to-mean',
  'did-parallel-trends',
  'regression-discontinuity',
  'propensity-score',
  'instrumental-variable',
  'epidemic-curve',
  'kaplan-meier-censoring',
  'hazard-ratio-ph',
  'competing-risks',
  'multilevel-data',
  'confidence-interval',
  // Thêm id module mới vào đây (đặt đúng vị trí theo thứ tự bài học mong muốn)
];
