/* Module: Khoảng tin cậy (mô phỏng lấy mẫu lặp lại) — nhóm: inference, status: ready */

EPI_MODULES.push({
  id: 'confidence-interval',
  group: 'inference',
  title: 'Khoảng tin cậy 95% thực sự nghĩa là gì',
  summary: 'Mô phỏng lấy mẫu lặp lại để thấy diễn giải đúng của "độ tin cậy 95%".',
  intro: {
    plain: 'Khi một nghiên cứu ước lượng một con số (ví dụ "40% dân số mắc bệnh"), nó thường kèm theo một "khoảng tin cậy 95%" — một dải giá trị quanh con số đó. Vì nghiên cứu chỉ dựa trên một mẫu chứ không phải toàn bộ dân số, luôn có sai số, và khoảng này diễn tả mức độ không chắc chắn.',
    why: 'Gần như ai cũng hiểu sai "khoảng tin cậy 95%". Người ta tưởng nó nghĩa là "95% khả năng giá trị thật nằm trong khoảng này". Thực ra ý nghĩa đúng nằm ở QUY TRÌNH: nếu lặp lại nghiên cứu rất nhiều lần, khoảng 95% số khoảng thu được sẽ chứa giá trị thật. Với một khoảng cụ thể, giá trị thật hoặc nằm trong, hoặc không — không có "xác suất 95%".',
    example: 'Giống như một xạ thủ bắn 100 phát vào bia. Ta nói "95% số phát trúng vòng tròn" — đó là đặc tính của cả loạt bắn. Nhưng nhìn vào MỘT phát đã bắn rồi, nó hoặc trúng hoặc trượt, không còn là "95%". Khoảng tin cậy cũng vậy: tính chất "95%" thuộc về quy trình lặp lại, không thuộc về một khoảng riêng lẻ.',
    howto: 'Bấm "chạy nghiên cứu" nhiều lần — mỗi lần rút một mẫu ngẫu nhiên từ cùng một dân số (có giá trị thật cố định, vẽ bằng đường dọc). Đếm xem bao nhiêu khoảng chứa đường thật. Chạy càng nhiều, tỷ lệ "trúng" càng tiến gần mức tin cậy bạn chọn.',
  },
  status: 'ready',
  render(root){
    // Quần thể thật: tỷ lệ p = 0.40 (ẩn với "nhà nghiên cứu")
    const TRUE_P = 0.40;

    root.innerHTML = `
      <div class="module-hero">
        <h2>"Khoảng tin cậy 95%" có phải là "95% khả năng giá trị thật nằm trong khoảng này"?</h2>
        <p>Đây là hiểu lầm phổ biến nhất về khoảng tin cậy. Ý nghĩa đúng nằm ở <strong>quy trình lặp lại</strong>: nếu lặp lại nghiên cứu nhiều lần, khoảng khoảng 95% số lần sẽ chứa giá trị thật. Hãy "chạy" nhiều nghiên cứu và đếm xem bao nhiêu khoảng trúng.</p>
      </div>

      <div class="panel">
        <div class="presets">
          <button class="btn btn-primary js-run-one">Chạy 1 nghiên cứu</button>
          <button class="btn js-run-many">Chạy 20 nghiên cứu</button>
          <button class="btn js-reset">Xóa hết</button>
        </div>
        <div class="fields-row">
          <div class="field">
            <label>Cỡ mẫu mỗi nghiên cứu <span class="hint">(n)</span></label>
            <input type="range" class="js-n" min="20" max="500" step="10" value="100">
            <span class="value js-nOut">100</span>
          </div>
          <div class="field">
            <label>Mức tin cậy <span class="hint"></span></label>
            <input type="range" class="js-conf" min="80" max="99" step="1" value="95">
            <span class="value js-confOut">95%</span>
          </div>
        </div>
      </div>

      <div class="grid-two">
        <div class="panel">
          <p class="panel-eyebrow">Các khoảng tin cậy từ những nghiên cứu đã chạy</p>
          <svg class="chart js-ci" viewBox="0 0 400 320" role="img" aria-label="Các khoảng tin cậy"></svg>
          <p style="font-size:12px;color:var(--ink-soft);margin:8px 0 0;">Đường dọc = giá trị thật của quần thể (thường ẩn trong thực tế). Khoảng <span style="color:var(--rose);">đỏ</span> = không chứa giá trị thật.</p>
        </div>

        <div class="panel">
          <p class="panel-eyebrow">Thống kê tích lũy</p>
          <div class="stat-cards">
            <div class="stat-card">
              <span class="stat-label">SỐ NGHIÊN CỨU</span>
              <span class="stat-value js-total">0</span>
              <span class="stat-desc">đã chạy</span>
            </div>
            <div class="stat-card">
              <span class="stat-label">% KHOẢNG TRÚNG</span>
              <span class="stat-value c-tp js-hitRate">—</span>
              <span class="stat-desc">chứa giá trị thật</span>
            </div>
          </div>
          <div class="risk-bars" style="margin-top:6px;">
            <div class="risk-bar-row">
              <span class="label">Tỷ lệ khoảng trúng</span>
              <div class="risk-bar-track"><div class="risk-bar-fill js-hitBar" style="background:var(--teal);"></div></div>
              <span class="risk-bar-value js-hitBarv">—</span>
            </div>
          </div>
          <p style="font-size:12.5px;color:var(--ink-soft);margin-top:10px;">Chạy càng nhiều, tỷ lệ trúng càng tiến gần mức tin cậy đã chọn.</p>
        </div>
      </div>

      <div class="panel panel-narrative">
        <p class="narrative js-narrative" aria-live="polite">Nhấn "Chạy 1 nghiên cứu" để bắt đầu. Mỗi lần chạy rút một mẫu ngẫu nhiên từ cùng một quần thể (tỷ lệ thật cố định) và tính một khoảng tin cậy.</p>
      </div>
    `;

    const $ = sel => root.querySelector(sel);
    const $$ = sel => root.querySelectorAll(sel);

    const zFor = { 80:1.2816, 85:1.4395, 90:1.6449, 95:1.9600, 99:2.5758 };
    function zScore(conf){
      if(zFor[conf]) return zFor[conf];
      // nội suy tuyến tính thô cho các mức lẻ
      const keys = Object.keys(zFor).map(Number).sort((a,b)=>a-b);
      for(let i=0;i<keys.length-1;i++){
        if(conf>=keys[i] && conf<=keys[i+1]){
          const f=(conf-keys[i])/(keys[i+1]-keys[i]);
          return zFor[keys[i]] + f*(zFor[keys[i+1]]-zFor[keys[i]]);
        }
      }
      return 1.96;
    }

    let studies = [];  // {phat, lo, hi, hit}

    function runStudy(){
      const n = parseInt($('.js-n').value,10);
      const conf = parseInt($('.js-conf').value,10);
      const z = zScore(conf);
      // rút mẫu nhị thức: đếm số "thành công" trong n phép thử Bernoulli(TRUE_P)
      let successes = 0;
      for(let i=0;i<n;i++){ if(Math.random() < TRUE_P) successes++; }
      const phat = successes/n;
      const se = Math.sqrt(phat*(1-phat)/n);
      const lo = phat - z*se;
      const hi = phat + z*se;
      const hit = (TRUE_P >= lo && TRUE_P <= hi);
      studies.push({ phat, lo, hi, hit });
      if(studies.length > 40) studies = studies.slice(-40); // giữ tối đa 40 dòng gần nhất
    }

    function draw(){
      const W=400,H=320, mL=16,mR=16,mT=16,mB=28;
      const pw=W-mL-mR, ph=H-mT-mB;
      const xMin=0.15, xMax=0.65;
      const x = p => mL + ((p-xMin)/(xMax-xMin))*pw;
      const rows = studies.length || 1;
      const rowH = Math.min(14, ph/Math.max(rows,1));
      let svg='';
      // trục
      [0.2,0.3,0.4,0.5,0.6].forEach(v=>{
        svg += '<line x1="'+x(v)+'" y1="'+mT+'" x2="'+x(v)+'" y2="'+(H-mB)+'" stroke="#EEF2F2"/>'+
               '<text x="'+x(v)+'" y="'+(H-mB+15)+'" font-size="9" fill="#51666B" text-anchor="middle">'+v.toFixed(1)+'</text>';
      });
      // đường giá trị thật
      svg += '<line x1="'+x(TRUE_P)+'" y1="'+mT+'" x2="'+x(TRUE_P)+'" y2="'+(H-mB)+'" stroke="#152426" stroke-width="1.5" stroke-dasharray="4 3"/>';
      studies.forEach((s,i)=>{
        const yy = mT + i*rowH + rowH/2;
        const col = s.hit ? '#0E8A82' : '#BD4257';
        svg += '<line x1="'+x(Math.max(xMin,s.lo))+'" y1="'+yy+'" x2="'+x(Math.min(xMax,s.hi))+'" y2="'+yy+'" stroke="'+col+'" stroke-width="2"/>'+
               '<circle cx="'+x(s.phat)+'" cy="'+yy+'" r="2.5" fill="'+col+'"/>';
      });
      $('.js-ci').innerHTML = svg;
    }

    function update(){
      draw();
      const total = studies.length;
      $('.js-total').textContent = total;
      if(total>0){
        const hits = studies.filter(s=>s.hit).length;
        const rate = hits/total;
        $('.js-hitRate').textContent = Math.round(rate*100)+'%';
        $('.js-hitBar').style.width = (rate*100)+'%';
        $('.js-hitBarv').textContent = hits+'/'+total;

        const conf = parseInt($('.js-conf').value,10);
        const last = studies[studies.length-1];
        $('.js-narrative').innerHTML =
          'Đã chạy <b class="highlight-text">'+total+'</b> nghiên cứu; <b class="highlight-text">'+Math.round(rate*100)+'%</b> số khoảng chứa giá trị thật '+
          '(mục tiêu lý thuyết: '+conf+'%). Khoảng gần nhất là ['+(last.lo*100).toFixed(0)+'%, '+(last.hi*100).toFixed(0)+'%] — '+
          (last.hit? 'khoảng này <b class="highlight-text">trúng</b>.' : 'khoảng này <b class="warn-text">trượt</b> (không chứa giá trị thật).')+
          ' <br><span style="color:var(--ink-soft);">Lưu ý: với một khoảng cụ thể, giá trị thật hoặc nằm trong hoặc không — "'+conf+'%" mô tả tỷ lệ trúng của <b>quy trình</b> khi lặp lại, không phải xác suất của một khoảng riêng lẻ.</span>';
      } else {
        $('.js-hitRate').textContent = '—';
        $('.js-hitBar').style.width = '0%';
        $('.js-hitBarv').textContent = '—';
      }
    }

    $('.js-run-one').addEventListener('click', ()=>{ runStudy(); update(); });
    $('.js-run-many').addEventListener('click', ()=>{ for(let i=0;i<20;i++) runStudy(); update(); });
    $('.js-reset').addEventListener('click', ()=>{ studies=[]; update(); });
    $('.js-n').addEventListener('input', ()=>{ $('.js-nOut').textContent=$('.js-n').value; });
    $('.js-conf').addEventListener('input', ()=>{ $('.js-confOut').textContent=$('.js-conf').value+'%'; });

    // trạng thái ban đầu
    $('.js-nOut').textContent=$('.js-n').value;
    $('.js-confOut').textContent=$('.js-conf').value+'%';
    draw();
  }
});
