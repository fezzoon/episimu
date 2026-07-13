/* =====================================================================
   MODULE TEMPLATE — Mô phỏng dịch tễ
   =====================================================================
   MỤC ĐÍCH FILE NÀY: đây là file DUY NHẤT bạn cần đính kèm vào một phiên
   chat AI mới khi muốn nhờ viết thêm một khái niệm/mô phỏng mới. Không
   cần đính kèm index.html, core/shell.js hay các module khác — file này
   tự nó đã đủ thông tin để AI viết ra một file modules/<id>.js hợp lệ,
   dùng đúng bộ class CSS đã có sẵn trong dự án.

   SAU KHI CÓ FILE MODULE MỚI TỪ AI:
   1. Lưu vào modules/[id].js  (tên file = id, xem quy ước bên dưới)
   2. Mở manifest.js, thêm '[id]' vào mảng EPI_MANIFEST (đặt đúng vị trí
      theo thứ tự bài học mong muốn).
   Xong. KHÔNG cần sửa index.html. Loader tự nạp module theo manifest.
   Mở trang kèm ?dev (vd index.html?dev) để xác nhận module được nhận đúng;
   nếu tên file và id không khớp, hoặc quên bước nào, trang sẽ báo lỗi rõ.
   ===================================================================== */


/* ---------------------------------------------------------------------
   1) HỢP ĐỒNG (CONTRACT) CỦA MỘT MODULE
   --------------------------------------------------------------------- */
//
// EPI_MODULES.push({
//   id:      'chuoi-dinh-danh-duy-nhat',   // chữ thường, nối bằng dấu -,
//                                          // PHẢI trùng với tên file .js
//   group:   'measurement | design | association | bias | causal |
//             screening | outbreak | survival | inference',
//   title:   'Tên hiển thị trên sidebar',
//   summary: 'Mô tả 1 câu, hiện dưới dạng breadcrumb khi chọn module',
//   status:  'ready' | 'draft',            // 'draft' vẫn hiện trên sidebar,
//                                          // có nhãn "nháp", vẫn bấm được.
//                                          // CHỈ nhận đúng 2 giá trị này.
//
// LƯU Ý — hệ thống có validation tự động khi khởi động (validateModules
// trong core/shell.js) hoạt động theo CHẾ ĐỘ KÉP:
//  • Bình thường (sinh viên đang học): module nào khai báo hỏng (thiếu
//    id/title/group/render, group không có trong EPI_GROUPS, trùng id, status
//    lạ) sẽ bị LOẠI khỏi danh sách — các module còn lại VẪN CHẠY, không bao
//    giờ trắng trang. Một dải cảnh báo nhỏ hiện số module bị bỏ qua.
//  • Author-time: thêm ?dev vào URL (vd index.html?dev) để dải cảnh báo liệt
//    kê CHI TIẾT từng lỗi — dùng khi soạn/kiểm tra module trước khi lên lớp.
// Ngoài ra render() được bọc try/catch: nếu 1 module ném lỗi lúc chạy, chỉ
// khu vực nội dung báo lỗi, các module khác vẫn dùng bình thường.
// → Thực tế: luôn mở thử index.html?dev sau khi thêm module mới để chắc chắn
//   module được nhận đúng (không nằm trong danh sách bị bỏ qua).
//
// TRƯỜNG intro (BẮT BUỘC với mọi module mới) — khối "Dành cho người mới":
//   intro: {
//     plain:   'Khái niệm này là gì? — giải thích bằng ngôn ngữ ĐỜI THƯỜNG,
//               KHÔNG công thức, KHÔNG thuật ngữ. Viết cho người CHƯA từng học
//               dịch tễ. Đây là phần quan trọng nhất.',
//     why:     'Vì sao cần quan tâm? — hệ quả thực tế nếu hiểu sai khái niệm.',
//     example: 'Ví dụ thực tế — một tình huống cụ thể, dễ hình dung (bữa tiệc,
//               máy báo cháy, xạ thủ bắn bia...). Dùng phép so sánh đời thường.',
//     howto:   'Cách dùng mô phỏng bên dưới — chỉ dẫn thao tác cho người mới.',
//   }
//   shell.js tự render khối này (thu gọn được) phía trên phần render(). KHÔNG
//   tự vẽ khối giới thiệu trong render() — chỉ cần điền trường intro. Quy tắc
//   vàng: nếu một sinh viên năm nhất chưa học môn này đọc phần intro mà vẫn
//   thấy khó hiểu, hãy viết lại đơn giản hơn. Phần render() bên dưới mới là
//   nơi trình bày kỹ thuật (công thức, số liệu).
//   render(root){
//     // root là 1 <div> rỗng — toàn quyền vẽ lên bằng root.innerHTML = `...`
//     // Sau đó LUÔN lấy phần tử bằng root.querySelector/querySelectorAll,
//     // KHÔNG dùng document.getElementById — tránh xung đột id với module khác.
//   },
//   destroy(root){
//     // TÙY CHỌN. root.innerHTML sẽ tự bị xóa khi sinh viên chuyển module,
//     // nên phần lớn module KHÔNG cần destroy(). Chỉ cần viết destroy() nếu
//     // module có setInterval/setTimeout, hoặc gắn sự kiện lên window/document
//     // (thay vì lên phần tử bên trong root) — phải hủy ở đây để tránh rò rỉ.
//   }
// });


/* ---------------------------------------------------------------------
   2) CÁC CLASS CSS DÙNG CHUNG (định nghĩa sẵn ở core/styles.css)
      Dùng lại các class này thay vì tự viết CSS mới, để giao diện đồng bộ.
   --------------------------------------------------------------------- */
//
// Bố cục & khối:
//   .module-hero, .module-hero h2, .module-hero p   → khối tiêu đề mở đầu
//   .panel                                          → khung thẻ trắng bo góc
//   .panel.draft-panel                              → khung viền đứt (đang xây dựng)
//   .panel-eyebrow                                  → nhãn nhỏ in hoa phía trên 1 khối
//   .grid-two                                       → lưới 2 cột (tự dồn 1 cột trên di động)
//   .panel-narrative + <p class="narrative">        → khối diễn giải bằng ngôn ngữ tự nhiên;
//       dùng <b class="highlight-text"> và <b class="warn-text"> để nhấn mạnh số liệu
//
// Điều khiển đầu vào:
//   .presets, .presets-label, .btn, .btn-primary    → hàng nút "tình huống mẫu"
//   .fields-row, .field, .field label, .field .hint,
//   .field input[type=range], .field .value         → nhóm thanh trượt có nhãn + giá trị
//   .data-table (input[type=number] trong <td>)     → bảng số liệu nhập tay được
//
// Kết quả & số liệu:
//   .stat-cards, .stat-card, .stat-label,
//   .stat-value, .stat-desc                         → thẻ số liệu lớn (PPV, RR, HR, ...)
//   .risk-bars, .risk-bar-row, .risk-bar-track,
//   .risk-bar-fill, .risk-bar-value                 → thanh ngang so sánh 2 nguy cơ/tỷ lệ
//   details.formula-box > summary + pre             → khối "Xem công thức" ẩn/hiện mặc định
//
// Quần thể dạng icon (isotype / population chart):
//   .pop-groups, .pop-group, .pop-group h3, .count  → 2 (hoặc nhiều) nhóm quần thể song song
//   .icon-array, .icon-dot                          → lưới chấm tròn, mỗi chấm = 1 cá thể
//   .bg-tp / .bg-fn / .bg-tn / .bg-fp                → màu ngữ nghĩa chuẩn của dự án:
//       tp = đúng dương (teal) · fn = bỏ sót (amber) · tn = đúng âm (steel, mờ) · fp = báo nhầm (rose)
//   .ring-positive                                  → viền nét đứt = "được xét nghiệm/phân loại dương tính"
//   .legend, .legend .dot                           → danh sách chú giải màu
//
// Biểu đồ: KHÔNG có thư viện chart nào được nạp sẵn (để nhẹ, không phụ
//   thuộc CDN). Vẽ biểu đồ bằng SVG viết tay — xem modules/ppv-npv-prevalence.js
//   làm ví dụ (hàm drawChart trong đó dựng path/line/circle bằng chuỗi string).
//   Class có sẵn: .chart, .chart-legend, .line-teal, .line-steel
//
// Tiện ích JS có sẵn toàn cục (định nghĩa ở core/shell.js, luôn nạp trước
// mọi module, không cần import gì):
//   EpiUtils.shuffle(array)        → xáo trộn mảng tại chỗ (dùng cho icon-array)
//   EpiUtils.pct(x, digits=1)      → format số 0-1 thành "xx.x%", trả "—" nếu NaN/Infinity
//
// Biến màu CSS toàn cục (dùng qua var(--ten-bien), không cần định nghĩa lại):
//   --teal (đúng/dương)   --steel (đúng/âm)   --amber (cảnh báo nhẹ — bỏ sót)
//   --rose (cảnh báo mạnh — báo nhầm)   --ink   --ink-soft   --line   --card   --bg
//   --font-display   --font-body   --font-mono   --font-label
//
// QUY ƯỚC FONT (quan trọng với tiếng Việt):
//   • Text tiếng Việt có dấu (nhãn, tiêu đề, câu diễn giải, kể cả chuỗi trộn
//     số + chữ như "5,0 năm"): dùng --font-body hoặc --font-label. TUYỆT ĐỐI
//     KHÔNG dùng --font-mono cho text tiếng Việt — nhiều font monospace thiếu
//     glyph tổ hợp tiếng Việt, gây tách dấu kiểu "kế´t", "SẮP CÓ" giãn dấu.
//   • --font-mono CHỈ dùng cho số thuần và mã (giá trị bảng, ô nhập số, công
//     thức thuần ký hiệu) — nơi việc căn thẳng cột mới có giá trị.
//   • Nhãn nhỏ / chữ hoa kiểu "eyebrow": dùng class .panel-eyebrow có sẵn
//     (đã set --font-label), không tự đặt font-mono + uppercase cho chữ Việt.


/* ---------------------------------------------------------------------
   3) VÍ DỤ TỐI GIẢN — copy từ đây, đổi id/group/title, viết render() thật
   --------------------------------------------------------------------- */

EPI_MODULES.push({
  id: 'vi-du-toi-gian',
  group: 'measurement',
  title: 'Tên khái niệm hiển thị trên sidebar',
  summary: 'Mô tả ngắn 1 câu, hiện ở breadcrumb.',
  status: 'draft',
  intro: {
    plain: 'Giải thích khái niệm bằng ngôn ngữ đời thường cho người chưa biết gì.',
    why: 'Vì sao khái niệm này quan trọng / hậu quả nếu hiểu sai.',
    example: 'Một ví dụ thực tế, dễ hình dung, có thể dùng phép so sánh đời thường.',
    howto: 'Hướng dẫn người mới cách tương tác với mô phỏng bên dưới.',
  },
  render(root){
    root.innerHTML = `
      <div class="module-hero">
        <h2>Tiêu đề gợi mở — nên đặt dạng câu hỏi nếu phù hợp</h2>
        <p>Câu dẫn ngắn giải thích mô phỏng này giúp sinh viên hiểu điều gì, và vì sao khái niệm này hay bị hiểu sai.</p>
      </div>
      <div class="panel">
        <p class="panel-eyebrow">Nhãn nhỏ mô tả khối này</p>
        <div class="fields-row">
          <div class="field">
            <label>Tên tham số <span class="hint">(ký hiệu)</span></label>
            <input type="range" class="js-param" min="0" max="100" value="50">
            <span class="value js-paramOut">50</span>
          </div>
        </div>
      </div>
      <div class="panel panel-narrative">
        <p class="narrative js-narrative" aria-live="polite"></p>
      </div>
    `;
    const $ = sel => root.querySelector(sel);
    function update(){
      const v = $('.js-param').value;
      $('.js-paramOut').textContent = v;
      $('.js-narrative').innerHTML = 'Giá trị hiện tại là <b class="highlight-text">'+v+'</b>.';
    }
    $('.js-param').addEventListener('input', update);
    update();
  }
});

/* Xoá EPI_MODULES.push(...) ở trên sau khi đã hiểu cấu trúc — đây chỉ là
   ví dụ minh họa, không phải một khái niệm dịch tễ thật. */
