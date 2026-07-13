/* Module: Số người cần điều trị (NNT) — nhóm: association, status: ready */

EPI_MODULES.push({
  id: 'number-needed-to-treat',
  group: 'association',
  title: 'Số cần điều trị (NNT): "nguy cơ giảm 50%" nghĩa là gì?',
  summary: 'Vì sao giảm nguy cơ tương đối nghe ấn tượng nhưng có thể ít ý nghĩa thực tế.',
  status: 'ready',
  intro: {
    plain: 'Khi một loại thuốc được quảng cáo "giảm 50% nguy cơ", con số đó nghe rất ấn tượng. Nhưng "giảm 50%" là giảm tương đối — nó không cho biết thực tế bao nhiêu người được lợi. "Số cần điều trị" (NNT) trả lời câu hỏi thực tế hơn: cần điều trị cho bao nhiêu người thì có thêm MỘT người tránh được bệnh?',
    why: 'Đây là một trong những cách con số y tế bị hiểu lầm hoặc thổi phồng nhiều nhất. "Giảm 50%" từ nguy cơ 2% xuống 1% và "giảm 50%" từ 40% xuống 20% nghe giống nhau, nhưng lợi ích thực tế khác nhau hàng chục lần. NNT giúp bệnh nhân và bác sĩ đánh giá đúng một can thiệp có đáng làm không.',
    example: 'Thuốc A giảm nguy cơ từ 2% xuống 1% (giảm tương đối 50%). Nghĩa là phải điều trị 100 người mới tránh được 1 ca bệnh — NNT = 100. Thuốc B giảm từ 40% xuống 20% (cũng "giảm 50%"), nhưng chỉ cần điều trị 5 người là tránh được 1 ca — NNT = 5. Cùng "giảm 50%" nhưng thuốc B hữu ích hơn thuốc A gấp 20 lần.',
    howto: 'Kéo hai thanh trượt: nguy cơ khi không điều trị, và nguy cơ khi có điều trị. Quan sát cả ba con số — giảm nguy cơ tương đối, giảm tuyệt đối, và NNT — thay đổi ra sao. Chú ý cách cùng một "% giảm tương đối" cho ra NNT rất khác nhau tùy nguy cơ nền.',
  },
  render(root){
    root.innerHTML = `
      <div class="module-hero">
        <h2>"Thuốc này giảm 50% nguy cơ" — nhưng thực tế bao nhiêu người được lợi?</h2>
        <p>Giảm nguy cơ <strong>tương đối</strong> nghe ấn tượng nhưng che giấu lợi ích thực tế. Số cần điều trị (NNT) chuyển nó thành con số cụ thể: cần điều trị cho bao nhiêu người để cứu được một người.</p>
      </div>

      <div class="panel">
        <div class="presets">
          <span class="presets-label">Tình huống mẫu:</span>
          <button class="btn js-preset" data-c="2" data-t="1">Nguy cơ nền thấp (2%→1%)</button>
          <button class="btn js-preset" data-c="40" data-t="20">Nguy cơ nền cao (40%→20%)</button>
          <button class="btn js-preset" data-c="20" data-t="15">Giảm nhỏ (20%→15%)</button>
        </div>
        <div class="fields-row">
          <div class="field">
            <label>Nguy cơ khi KHÔNG điều trị <span class="hint">(%)</span></label>
            <input type="range" class="js-ctrl" min="1" max="60" value="20">
            <span class="value js-ctrlOut">20%</span>
          </div>
          <div class="field">
            <label>Nguy cơ khi CÓ điều trị <span class="hint">(%)</span></label>
            <input type="range" class="js-treat" min="0" max="60" value="10">
            <span class="value js-treatOut">10%</span>
          </div>
        </div>
      </div>

      <div class="grid-two">
        <div class="panel">
          <p class="panel-eyebrow">100 người được điều trị</p>
          <div class="pop-groups">
            <div class="pop-group" style="min-width:100%;">
              <h3>Kết cục dự kiến <span class="count js-savedCount">—</span></h3>
              <div class="icon-array js-grid"></div>
            </div>
          </div>
          <ul class="legend">
            <li><i class="dot bg-fp"></i> vẫn mắc bệnh dù có điều trị</li>
            <li><i class="dot bg-tp"></i> được điều trị cứu khỏi (nhờ can thiệp)</li>
            <li><i class="dot bg-tn"></i> vốn không mắc bệnh (điều trị không đổi gì)</li>
          </ul>
        </div>

        <div class="panel">
          <p class="panel-eyebrow">Ba cách nhìn cùng một hiệu quả</p>
          <div class="stat-cards" style="flex-direction:column;">
            <div class="stat-card">
              <span class="stat-label">GIẢM NGUY CƠ TƯƠNG ĐỐI (RRR)</span>
              <span class="stat-value js-rrr" style="color:var(--amber);">50%</span>
              <span class="stat-desc">con số hay được quảng cáo — nghe ấn tượng</span>
            </div>
            <div class="stat-card">
              <span class="stat-label">GIẢM NGUY CƠ TUYỆT ĐỐI (ARR)</span>
              <span class="stat-value js-arr" style="color:var(--steel);">10%</span>
              <span class="stat-desc">chênh lệch nguy cơ thực tế</span>
            </div>
            <div class="stat-card">
              <span class="stat-label">SỐ CẦN ĐIỀU TRỊ (NNT)</span>
              <span class="stat-value c-tp js-nnt">10</span>
              <span class="stat-desc">số người phải điều trị để cứu 1 người</span>
            </div>
          </div>
          <details class="formula-box" style="margin-top:4px;">
            <summary>Xem công thức</summary>
            <pre>RRR = (nguy cơ_chứng − nguy cơ_điều trị) / nguy cơ_chứng
ARR = nguy cơ_chứng − nguy cơ_điều trị
NNT = 1 / ARR  (làm tròn lên)</pre>
          </details>
        </div>
      </div>

      <div class="panel panel-narrative">
        <p class="narrative js-narrative" aria-live="polite"></p>
      </div>
    `;

    const $ = sel => root.querySelector(sel);
    const $$ = sel => root.querySelectorAll(sel);

    function buildGrid(saved, stillSick){
      // 100 chấm: bg-tn = không mắc (khỏe nền), bg-fp = vẫn mắc, bg-tp = được cứu
      const healthy = 100 - stillSick - saved;
      const list = [];
      for(let i=0;i<healthy;i++) list.push('bg-tn');
      for(let i=0;i<saved;i++) list.push('bg-tp');
      for(let i=0;i<stillSick;i++) list.push('bg-fp');
      // xáo trộn nhẹ để trực quan (giữ ổn định bằng cách không shuffle random mỗi lần)
      const container = $('.js-grid');
      container.innerHTML = list.map(c=>'<span class="icon-dot '+c+'"></span>').join('');
    }

    function render(){
      let ctrl = parseInt($('.js-ctrl').value,10)/100;
      let treat = parseInt($('.js-treat').value,10)/100;
      // điều trị không nên làm nguy cơ cao hơn không điều trị trong mô hình này
      if(treat > ctrl) treat = ctrl;
      $('.js-ctrlOut').textContent = Math.round(ctrl*100)+'%';
      $('.js-treatOut').textContent = Math.round(treat*100)+'%';

      const arr = ctrl - treat;
      const rrr = ctrl>0 ? arr/ctrl : 0;
      const nnt = arr>0 ? Math.ceil(1/arr) : null;

      $('.js-rrr').textContent = Math.round(rrr*100)+'%';
      $('.js-arr').textContent = Math.round(arr*100)+'%';
      $('.js-nnt').textContent = nnt!==null ? nnt : '∞';

      // trong 100 người: số vẫn mắc = treat*100, số được cứu = arr*100
      const stillSick = Math.round(treat*100);
      const saved = Math.round(arr*100);
      $('.js-savedCount').textContent = 'cứu được ' + saved + '/100';
      buildGrid(saved, stillSick);

      let msg;
      if(nnt===null){
        msg = 'Điều trị không làm giảm nguy cơ ở mức này (hai nguy cơ bằng nhau), nên không cứu thêm được ai — NNT vô hạn.';
      } else if(nnt >= 50){
        msg = 'Giảm nguy cơ tương đối <b class="warn-text">'+Math.round(rrr*100)+'%</b> nghe ấn tượng, nhưng vì nguy cơ nền thấp, giảm tuyệt đối chỉ <b class="highlight-text">'+Math.round(arr*100)+
              '%</b> — phải điều trị tới <b class="warn-text">'+nnt+'</b> người mới cứu được 1 người. Đây là lý do không nên chỉ nhìn con số "% giảm tương đối".';
      } else {
        msg = 'Giảm nguy cơ tương đối <b class="highlight-text">'+Math.round(rrr*100)+'%</b> và giảm tuyệt đối <b class="highlight-text">'+Math.round(arr*100)+
              '%</b>. Chỉ cần điều trị <b class="highlight-text">'+nnt+'</b> người là cứu được 1 người — can thiệp có ý nghĩa thực tế rõ rệt.';
      }
      $('.js-narrative').innerHTML = msg + ' <br><span style="color:var(--ink-soft);">Cùng một % giảm tương đối có thể cho NNT rất khác nhau tùy nguy cơ nền — luôn hỏi con số tuyệt đối.</span>';
    }

    $$('.js-preset').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        $('.js-ctrl').value = btn.dataset.c;
        $('.js-treat').value = btn.dataset.t;
        render();
      });
    });
    [$('.js-ctrl'), $('.js-treat')].forEach(s => s.addEventListener('input', render));
    render();
  }
});
