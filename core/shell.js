/* =====================================================================
   Mô phỏng dịch tễ — SHELL ENGINE
   =====================================================================
   File này là phần lõi: tiện ích dùng chung, danh sách nhóm khái niệm,
   và bộ máy điều hướng (sidebar, routing qua location.hash). Hầu như
   KHÔNG cần sửa file này khi chỉ muốn thêm một khái niệm mới.

   THỨ TỰ NẠP FILE trong index.html (quan trọng):
     1) core/styles.css       (qua <link>)
     2) core/shell.js         (file này — định nghĩa EPI_MODULES = [] rỗng)
     3) modules/*.js          (mỗi file gọi EPI_MODULES.push({...}))
     4) gọi hàm init() ở dòng cuối cùng, sau khi mọi module đã nạp

   Muốn thêm khái niệm mới? Không sửa file này — xem module-template.js.
   ===================================================================== */

const EpiUtils = {
  shuffle(arr){
    for(let i=arr.length-1;i>0;i--){
      const j = Math.floor(Math.random()*(i+1));
      [arr[i],arr[j]] = [arr[j],arr[i]];
    }
    return arr;
  },
  pct(x, digits){
    digits = (digits===undefined) ? 1 : digits;
    return isFinite(x) ? (x*100).toFixed(digits)+'%' : '—';
  }
};

const EPI_GROUPS = [
  {id:'measurement', title:'Đo lường dịch tễ cơ bản'},
  {id:'design',      title:'Thiết kế nghiên cứu'},
  {id:'association', title:'Đo lường kết hợp & tác động'},
  {id:'bias',        title:'Sai số hệ thống & nhiễu'},
  {id:'causal',      title:'Suy luận nhân quả nâng cao'},
  {id:'screening',   title:'Sàng lọc & xét nghiệm chẩn đoán'},
  {id:'outbreak',    title:'Điều tra dịch bệnh & mô hình lây truyền'},
  {id:'survival',    title:'Phân tích sống còn'},
  {id:'inference',   title:'Nền tảng thống kê suy luận'},
];

const EPI_MODULES = [];
// ↑ Mảng này RỖNG ở đây — mỗi file trong modules/ sẽ tự thêm module
// của mình vào đây bằng EPI_MODULES.push({...}) khi được nạp.

/* ---- Kiểm tra tính toàn vẹn của module khi khởi động ----
   Triết lý: TÁCH hai môi trường thay vì chọn một.
   • RUNTIME (mặc định, sinh viên đang học): FAIL-SAFE. Module nào khai báo
     hỏng thì bị LOẠI khỏi danh sách, các module còn lại vẫn chạy bình thường —
     một module lỗi KHÔNG bao giờ làm trắng màn hình giữa buổi giảng. Một dải
     cảnh báo nhỏ chỉ hiện khi thực sự có lỗi.
   • AUTHOR-TIME (thêm ?dev vào URL, lúc đang soạn/kiểm tra module): dải cảnh
     báo hiện đầy đủ chi tiết từng lỗi để sửa ngay trước khi lên lớp.
   Trả về { valid: [...module tốt...], problems: [...mô tả lỗi...] }. */
function validateModules(){
  const problems = [];
  const valid = [];
  const validGroupIds = EPI_GROUPS.map(g => g.id);
  const seenIds = {};
  const ID_FORMAT = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;  // chữ thường, số, nối bằng "-"
  EPI_MODULES.forEach((m, i) => {
    const errs = [];
    const where = m && m.id ? 'module "'+m.id+'"' : 'module thứ '+(i+1)+' (thiếu id)';
    if(!m || typeof m !== 'object'){ problems.push('Phần tử thứ '+(i+1)+' trong EPI_MODULES không phải object.'); return; }
    if(!m.id)                           errs.push('thiếu trường bắt buộc "id"');
    else if(!ID_FORMAT.test(m.id))      errs.push('id "'+m.id+'" sai định dạng (chỉ dùng chữ thường, số và dấu "-"; đây là id dùng cho URL)');
    if(!m.title)                        errs.push('thiếu trường bắt buộc "title"');
    if(typeof m.render !== 'function')  errs.push('thiếu hàm "render(root)"');
    if(!m.group)                        errs.push('thiếu trường bắt buộc "group"');
    else if(validGroupIds.indexOf(m.group) === -1)
      errs.push('group "'+m.group+'" không có trong EPI_GROUPS (nhóm hợp lệ: '+validGroupIds.join(', ')+')');
    if(m.status && m.status !== 'ready' && m.status !== 'draft')
      errs.push('status "'+m.status+'" không hợp lệ (chỉ nhận "ready" hoặc "draft")');
    if(m.id){
      if(seenIds[m.id]) errs.push('id "'+m.id+'" bị trùng với một module khác — mỗi id phải là duy nhất');
      seenIds[m.id] = true;
    }
    if(errs.length){
      problems.push(where+': '+errs.join('; ')+'.');
    } else {
      valid.push(m);
    }
  });

  /* Đối chiếu 2 chiều với manifest — bắt đúng loại lỗi hay gặp khi AII/người
     thêm module trên các file tách rời:
     (a) có tên trong manifest nhưng file không tải được → thiếu/sai tên file;
     (b) có tên trong manifest, file tải được, nhưng KHÔNG có module nào mang
         id đó được push → id trong file không khớp tên trong manifest;
     (c) module được push nhưng id không nằm trong manifest → quên khai báo,
         hoặc id lệch (module vẫn chạy nhưng ngoài tầm kiểm soát của manifest). */
  const loadErrors = Array.isArray(window._EPI_LOAD_ERRORS) ? window._EPI_LOAD_ERRORS : [];
  const expected   = Array.isArray(window._EPI_EXPECTED_IDS) ? window._EPI_EXPECTED_IDS : null;
  loadErrors.forEach(id => {
    problems.push('manifest khai báo "'+id+'" nhưng không tải được file modules/'+id+'.js (thiếu file hoặc sai tên file).');
  });
  if(expected){
    const registeredIds = EPI_MODULES.map(m => m && m.id).filter(Boolean);
    expected.forEach(id => {
      if(loadErrors.indexOf(id) !== -1) return; // đã báo ở (a), khỏi báo trùng
      if(registeredIds.indexOf(id) === -1)
        problems.push('manifest khai báo "'+id+'" nhưng file modules/'+id+'.js không đăng ký module nào có id="'+id+'" (id trong file không khớp tên trong manifest).');
    });
    valid.forEach(m => {
      if(expected.indexOf(m.id) === -1)
        problems.push('module "'+m.id+'" được nạp nhưng KHÔNG có trong manifest — thêm "'+m.id+'" vào manifest.js để quản lý thứ tự và tránh thất lạc.');
    });
  }

  return { valid, problems };
}

/* Dải cảnh báo gọn — hiện phía trên nội dung, CHỈ khi có lỗi. Ở chế độ
   thường chỉ báo số lượng; thêm ?dev vào URL để xem chi tiết từng lỗi. */
function renderValidationBanner(problems){
  if(!problems.length) return;
  const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const devMode = /[?&]dev\b/.test(location.search);
  const host = document.getElementById('validationBanner');
  if(!host) return;
  let html =
    '<div class="vbanner"><div class="vbanner-head">'+
    '<strong>'+problems.length+' module bị bỏ qua do khai báo chưa đúng.</strong> '+
    'Các mô phỏng hợp lệ vẫn hoạt động bình thường.'+
    (devMode ? '' : ' <span class="vbanner-hint">Thêm <code>?dev</code> vào URL để xem chi tiết.</span>')+
    '</div>';
  if(devMode){
    html += '<ul class="vbanner-list">'+ problems.map(p => '<li>'+esc(p)+'</li>').join('') +'</ul>';
  }
  html += '</div>';
  host.innerHTML = html;
}

/* ---- Bộ máy điều hướng — không cần sửa ---- */
const sidebarEl       = document.getElementById('sidebar');
const contentHeaderEl = document.getElementById('contentHeader');
const moduleIntroEl   = document.getElementById('moduleIntro');
const moduleRootEl    = document.getElementById('moduleRoot');
const menuToggleEl    = document.getElementById('menuToggle');
const backdropEl      = document.getElementById('backdrop');

let currentModule = null;
/* ACTIVE_MODULES = danh sách module ĐÃ LỌC (chỉ những module hợp lệ).
   Toàn bộ engine bên dưới CHỈ đọc biến này, không đọc EPI_MODULES thô —
   nhờ vậy module khai báo hỏng không thể lọt vào sidebar hay routing.
   Được gán trong init() sau khi validateModules() chạy. */
let ACTIVE_MODULES = [];

function buildSidebar(){
  const byGroup = {};
  EPI_GROUPS.forEach(g => byGroup[g.id] = []);
  ACTIVE_MODULES.forEach(m => { (byGroup[m.group] = byGroup[m.group] || []).push(m); });

  sidebarEl.innerHTML = EPI_GROUPS.map(g=>{
    const mods = byGroup[g.id] || [];
    if(mods.length===0){
      return '<div class="nav-group empty"><p class="nav-group-title">'+g.title+'<span class="badge">sắp có</span></p></div>';
    }
    const items = mods.map(m=>
      '<li><button class="nav-item" data-id="'+m.id+'">'+m.title+
      (m.status==='draft' ? ' <span class="draft-tag">nháp</span>' : '') +
      '</button></li>'
    ).join('');
    return '<div class="nav-group"><p class="nav-group-title">'+g.title+'<span class="badge">'+mods.length+'</span></p><ul>'+items+'</ul></div>';
  }).join('');

  sidebarEl.querySelectorAll('.nav-item').forEach(btn=>{
    btn.addEventListener('click', ()=>{ location.hash = btn.dataset.id; });
  });
}

function highlightActive(id){
  sidebarEl.querySelectorAll('.nav-item').forEach(b=>{
    b.classList.toggle('active', b.dataset.id===id);
  });
}

/* renderIntro — dựng khối "Dành cho người mới" phía trên mỗi mô phỏng.
   Đọc trường mod.intro (tùy chọn) gồm 4 phần, tất cả đều là chuỗi:
     plain   : Khái niệm này là gì? — giải thích bằng ngôn ngữ đời thường,
               không công thức, không thuật ngữ (bắt buộc nếu có intro).
     why     : Vì sao cần quan tâm? — hệ quả thực tế nếu hiểu sai.
     example : Ví dụ thực tế — một tình huống cụ thể, dễ hình dung.
     howto   : Cách dùng mô phỏng này — chỉ dẫn thao tác cho người mới.
   Khối này thu gọn được: người mới mở đọc, người quen bấm để ẩn.
   Nếu module không khai báo intro, không hiện gì (không ép buộc). */
function renderIntro(mod){
  moduleIntroEl.innerHTML = '';
  const intro = mod.intro;
  if(!intro || typeof intro !== 'object') return;
  const esc = s => String(s==null?'':s);
  const parts = [];
  if(intro.plain)   parts.push(['Khái niệm này là gì?', intro.plain]);
  if(intro.why)     parts.push(['Vì sao cần quan tâm?', intro.why]);
  if(intro.example) parts.push(['Ví dụ thực tế', intro.example]);
  if(intro.howto)   parts.push(['Cách dùng mô phỏng bên dưới', intro.howto]);
  if(parts.length === 0) return;

  const body = parts.map(([h,t]) =>
    '<div class="intro-block"><h4>'+esc(h)+'</h4><p>'+esc(t)+'</p></div>'
  ).join('');

  moduleIntroEl.innerHTML =
    '<details class="intro-card" open>'+
    '<summary><span class="intro-tag">Dành cho người mới bắt đầu</span>'+
    '<span class="intro-toggle-hint">bấm để ẩn/hiện</span></summary>'+
    '<div class="intro-body">'+body+'</div>'+
    '</details>';
}

function renderBreadcrumb(mod){
  const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  const group = EPI_GROUPS.find(g=>g.id===mod.group);
  contentHeaderEl.innerHTML =
    '<p class="breadcrumb">'+(group?esc(group.title):'')+' <span class="sep">›</span> '+esc(mod.title)+
    (mod.status==='draft' ? ' <span class="draft-tag">nháp</span>' : '') + '</p>';
}

function renderWelcome(){
  contentHeaderEl.innerHTML = '';
  moduleIntroEl.innerHTML = '';
  const readyCount = ACTIVE_MODULES.filter(m=>m.status==='ready').length;
  const firstReady = ACTIVE_MODULES.find(m=>m.status==='ready');
  moduleRootEl.innerHTML =
    '<div class="module-hero"><h2>Chọn một khái niệm bên trái để bắt đầu</h2>' +
    '<p>Hiện có '+readyCount+' mô phỏng sẵn sàng, được nhóm theo '+EPI_GROUPS.length+' chủ đề trong chương trình dịch tễ học. Mỗi mô phỏng cho phép chỉnh tham số và quan sát kết quả thay đổi trực tiếp.</p></div>' +
    (firstReady ? '<button class="btn btn-primary js-start">Bắt đầu với: '+firstReady.title+'</button>' : '');
  const startBtn = moduleRootEl.querySelector('.js-start');
  if(startBtn) startBtn.addEventListener('click', ()=>{ location.hash = firstReady.id; });
  highlightActive(null);
  currentModule = null;
}

function selectModule(id){
  const mod = ACTIVE_MODULES.find(m=>m.id===id);
  if(!mod){ renderWelcome(); return; }
  if(currentModule && typeof currentModule.destroy === 'function'){
    try{ currentModule.destroy(moduleRootEl); }catch(e){ console.error(e); }
  }
  moduleRootEl.innerHTML = '';
  renderBreadcrumb(mod);
  renderIntro(mod);
  try {
    mod.render(moduleRootEl);
  } catch(e) {
    console.error('Lỗi khi render module "'+mod.id+'":', e);
    const esc = s => String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    moduleRootEl.innerHTML =
      '<div class="panel draft-panel"><p class="panel-eyebrow" style="color:var(--rose);">Lỗi hiển thị mô phỏng</p>'+
      '<p>Mô-đun "'+esc(mod.title)+'" gặp lỗi khi chạy nên không hiển thị được. '+
      'Các mô phỏng khác vẫn dùng bình thường. Chi tiết lỗi (dành cho người phát triển): <code>'+esc(e.message)+'</code></p></div>';
  }
  currentModule = mod;
  highlightActive(id);
  closeDrawer();
}

function openDrawer(){ sidebarEl.classList.add('open'); backdropEl.classList.add('show'); }
function closeDrawer(){ sidebarEl.classList.remove('open'); backdropEl.classList.remove('show'); }
menuToggleEl.addEventListener('click', ()=> sidebarEl.classList.contains('open') ? closeDrawer() : openDrawer());
backdropEl.addEventListener('click', closeDrawer);

window.addEventListener('hashchange', ()=>{
  const id = location.hash.slice(1);
  if(id) selectModule(id); else renderWelcome();
});

function init(){
  const { valid, problems } = validateModules();
  ACTIVE_MODULES = valid;
  renderValidationBanner(problems);   // chỉ hiện gì đó khi problems.length > 0
  buildSidebar();
  const id = location.hash.slice(1);
  if(id && ACTIVE_MODULES.find(m=>m.id===id)) selectModule(id);
  else renderWelcome();
}

/* ---- Bộ nạp module theo manifest ----
   Tự nạp các file modules/[id].js liệt kê trong window.EPI_MANIFEST bằng
   thẻ script tạo động — cách DUY NHẤT nạp thêm script hoạt động cả khi mở
   trực tiếp bằng file:// (fetch/import động bị CORS chặn trên file://).
   Nạp tuần tự để thứ tự trong manifest = thứ tự hiển thị. Sau khi mọi file
   đã tải xong (kể cả file lỗi), mới gọi init() đúng một lần.
   File nào không tải được được ghi vào window._EPI_LOAD_ERRORS để validation
   đối chiếu và báo "module khai báo trong manifest nhưng thiếu file". */
function loadModulesThenInit(){
  const manifest = Array.isArray(window.EPI_MANIFEST) ? window.EPI_MANIFEST : [];
  window._EPI_LOAD_ERRORS = [];
  window._EPI_EXPECTED_IDS = manifest.slice();  // để validation đối chiếu 2 chiều
  let i = 0;
  function next(){
    if(i >= manifest.length){ afterLoad(); return; }
    const id = manifest[i]; i++;
    if(typeof id !== 'string' || !id){ next(); return; }
    const s = document.createElement('script');
    s.src = 'modules/' + id + '.js';
    s.onload = next;
    s.onerror = () => { window._EPI_LOAD_ERRORS.push(id); next(); };
    document.body.appendChild(s);
  }
  function afterLoad(){
    /* Phát hiện trường hợp trình duyệt chặn nạp script động qua file:// :
       manifest có liệt kê module, nhưng KHÔNG có module nào được push vào
       EPI_MODULES VÀ cũng không phải do lỗi tên file (tất cả đều "load lỗi").
       Khi đó hướng dẫn người dùng dùng bản gộp hoặc chạy qua server. */
    const expectedNonEmpty = manifest.length > 0;
    const nothingRegistered = EPI_MODULES.length === 0;
    const allFailedToLoad = window._EPI_LOAD_ERRORS.length === manifest.length;
    const looksBlocked = location.protocol === 'file:' && expectedNonEmpty && nothingRegistered && allFailedToLoad;
    if(looksBlocked){
      renderFileProtocolHelp();
      return;
    }
    init();
  }
  next();
}

function renderFileProtocolHelp(){
  const host = document.getElementById('moduleRoot') || document.body;
  host.innerHTML =
    '<div class="panel draft-panel"><p class="panel-eyebrow" style="color:var(--rose);">Trình duyệt đang chặn nạp mô-đun</p>'+
    '<p>Trang không nạp được các mô phỏng vì trình duyệt chặn việc tải file phụ khi mở '+
    'trực tiếp bằng đường dẫn <code>file://</code>. Có hai cách khắc phục:</p>'+
    '<p style="margin-top:8px;"><strong>Cách 1 (đơn giản nhất):</strong> dùng bản gộp một-file. '+
    'Chạy <code>python3 build.py</code> rồi mở <code>dist/mo-phong-dich-te.html</code> — bản này '+
    'không cần nạp file phụ nên mở trực tiếp luôn được.</p>'+
    '<p><strong>Cách 2:</strong> chạy một máy chủ tĩnh tại thư mục dự án, ví dụ '+
    '<code>python3 -m http.server</code>, rồi mở <code>http://localhost:8000</code>.</p>'+
    '<p style="color:var(--ink-soft);font-size:12px;margin-top:8px;">Khi đưa lên hosting thật '+
    '(GitHub Pages, Netlify, máy chủ trường) thì không gặp vấn đề này.</p></div>';
}
// Lưu ý: KHÔNG gọi init() ở đây — index.html sẽ gọi init() ở dòng
// cuối cùng, sau khi mọi file trong modules/ đã được nạp xong.
