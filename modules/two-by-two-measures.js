/* Module: Bảng 2×2 — RR/OR/RD/NNT — nhóm: association, status: ready */

/* ---------------------------------------------------------------------
   MODULE 2 — Bảng 2×2: RR, OR, RD, NNT  (status: ready)
   --------------------------------------------------------------------- */
EPI_MODULES.push({
  id: 'two-by-two-measures',
  group: 'association',
  title: 'Bảng 2×2: RR, OR, RD, NNT',
  summary: 'Nhập số liệu vào bảng 2×2 và xem các thước đo kết hợp được tính ngay lập tức.',
  intro: {
    plain: 'Để biết một yếu tố (như hút thuốc) có liên quan đến một bệnh (như ung thư phổi) hay không, nhà dịch tễ thường sắp dữ liệu vào một bảng đơn giản 2 hàng × 2 cột: có/không phơi nhiễm, và có/không mắc bệnh. Từ 4 con số này, ta tính ra vài "thước đo" cho biết mối liên quan mạnh đến đâu.',
    why: 'Đây là công cụ nền tảng nhất của dịch tễ học — gần như mọi nghiên cứu đều bắt đầu từ một bảng như thế này. Hiểu các thước đo RR, OR, RD, NNT giúp bạn đọc được kết quả nghiên cứu và biết một mối liên quan là "gấp đôi nguy cơ" hay chỉ "cao hơn một chút".',
    example: 'Trong 100 người hút thuốc, 30 người mắc bệnh; trong 100 người không hút, 10 người mắc. "Nguy cơ tương đối" (RR) = 3 nghĩa là người hút thuốc có nguy cơ gấp 3 lần. "Số người cần điều trị/gây hại" (NNT) cho biết cứ bao nhiêu người hút thuốc thì có thêm một ca bệnh so với nếu họ không hút.',
    howto: 'Thay đổi 4 con số trong bảng và xem tất cả thước đo tự tính lại ngay. Thử tăng số ca bệnh ở nhóm phơi nhiễm để thấy nguy cơ tương đối tăng, và mở phần "công thức" nếu muốn biết mỗi con số được tính thế nào.',
  },
  status: 'ready',
  render(root){
    root.innerHTML = `
      <div class="module-hero">
        <h2>Từ bảng 2×2 đến số đo kết hợp</h2>
        <p>Nhập số liệu quan sát được vào 4 ô bên dưới. RR, OR, RD và NNT sẽ tự tính lại ngay khi bạn thay đổi số liệu.</p>
      </div>
      <div class="panel">
        <p class="panel-eyebrow">Bảng 2×2</p>
        <table class="data-table">
          <thead><tr><th></th><th>Có kết cục</th><th>Không có kết cục</th><th>Tổng</th></tr></thead>
          <tbody>
            <tr>
              <td class="rowlabel">Phơi nhiễm</td>
              <td class="num"><input type="number" class="js-a" value="30" min="0"></td>
              <td class="num"><input type="number" class="js-b" value="70" min="0"></td>
              <td class="num total js-rowExp">100</td>
            </tr>
            <tr>
              <td class="rowlabel">Không phơi nhiễm</td>
              <td class="num"><input type="number" class="js-c" value="10" min="0"></td>
              <td class="num"><input type="number" class="js-d" value="90" min="0"></td>
              <td class="num total js-rowUnexp">100</td>
            </tr>
            <tr>
              <td class="rowlabel">Tổng</td>
              <td class="num total js-colOutcome">40</td>
              <td class="num total js-colNoOutcome">160</td>
              <td class="num total">200</td>
            </tr>
          </tbody>
        </table>

        <div class="risk-bars">
          <div class="risk-bar-row">
            <span class="label">Nguy cơ — phơi nhiễm</span>
            <div class="risk-bar-track"><div class="risk-bar-fill js-barExp" style="background:var(--rose);"></div></div>
            <span class="risk-bar-value js-barExpVal">30.0%</span>
          </div>
          <div class="risk-bar-row">
            <span class="label">Nguy cơ — không phơi nhiễm</span>
            <div class="risk-bar-track"><div class="risk-bar-fill js-barUnexp" style="background:var(--steel);"></div></div>
            <span class="risk-bar-value js-barUnexpVal">10.0%</span>
          </div>
        </div>

        <div class="stat-cards">
          <div class="stat-card"><span class="stat-label">RR</span><span class="stat-value js-rr">3.00</span><span class="stat-desc">Risk Ratio</span></div>
          <div class="stat-card"><span class="stat-label">OR</span><span class="stat-value js-or">3.86</span><span class="stat-desc">Odds Ratio</span></div>
          <div class="stat-card"><span class="stat-label">RD</span><span class="stat-value js-rd">20.0%</span><span class="stat-desc">Risk Difference</span></div>
          <div class="stat-card"><span class="stat-label">NNT</span><span class="stat-value js-nnt">5</span><span class="stat-desc">Number Needed to Treat/Harm</span></div>
        </div>

        <div class="panel panel-narrative" style="margin-bottom:0;">
          <p class="narrative js-narrative" aria-live="polite"></p>
        </div>

        <details class="formula-box">
          <summary>Xem công thức</summary>
          <pre>RR = [a/(a+b)] / [c/(c+d)]
OR = (a×d) / (b×c)
RD = a/(a+b) − c/(c+d)
NNT = 1 / RD</pre>
        </details>
      </div>
    `;

    const $ = sel => root.querySelector(sel);
    const $$ = sel => root.querySelectorAll(sel);

    function update(){
      const a=+$('.js-a').value||0, b=+$('.js-b').value||0, c=+$('.js-c').value||0, d=+$('.js-d').value||0;
      const rowExp=a+b, rowUnexp=c+d;
      $('.js-rowExp').textContent=rowExp;
      $('.js-rowUnexp').textContent=rowUnexp;
      $('.js-colOutcome').textContent=a+c;
      $('.js-colNoOutcome').textContent=b+d;

      const riskExp = rowExp ? a/rowExp : NaN;
      const riskUnexp = rowUnexp ? c/rowUnexp : NaN;
      const rr = (isFinite(riskUnexp) && riskUnexp!==0) ? riskExp/riskUnexp : NaN;
      const or = (b*c)!==0 ? (a*d)/(b*c) : NaN;
      const rd = (isFinite(riskExp) && isFinite(riskUnexp)) ? riskExp-riskUnexp : NaN;
      const nnt = (isFinite(rd) && rd!==0) ? Math.abs(1/rd) : NaN;

      $('.js-rr').textContent = isFinite(rr) ? rr.toFixed(2) : '—';
      $('.js-or').textContent = isFinite(or) ? or.toFixed(2) : '—';
      $('.js-rd').textContent = isFinite(rd) ? EpiUtils.pct(rd) : '—';
      $('.js-nnt').textContent = isFinite(nnt) ? Math.ceil(nnt) : '—';

      $('.js-barExp').style.width = isFinite(riskExp) ? Math.min(100,riskExp*100)+'%' : '0%';
      $('.js-barUnexp').style.width = isFinite(riskUnexp) ? Math.min(100,riskUnexp*100)+'%' : '0%';
      $('.js-barExpVal').textContent = EpiUtils.pct(riskExp);
      $('.js-barUnexpVal').textContent = EpiUtils.pct(riskUnexp);

      if(isFinite(rr)){
        const dir = rr>1 ? 'cao hơn' : (rr<1 ? 'thấp hơn' : 'bằng');
        $('.js-narrative').innerHTML =
          'Nguy cơ ở nhóm phơi nhiễm <b class="highlight-text">'+dir+'</b> '+rr.toFixed(2)+' lần so với nhóm không phơi nhiễm (RR = '+rr.toFixed(2)+'). '+
          'Nếu quan hệ này là nhân quả, cứ khoảng <b class="highlight-text">'+(isFinite(nnt)?Math.ceil(nnt):'—')+'</b> người được phơi nhiễm thì có thêm 1 người xảy ra kết cục so với nếu họ không phơi nhiễm.';
      } else {
        $('.js-narrative').textContent = 'Nhập đủ số liệu vào cả 4 ô để xem diễn giải.';
      }
    }
    $$('.js-a, .js-b, .js-c, .js-d').forEach(inp => inp.addEventListener('input', update));
    update();
  }
});
