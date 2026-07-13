/* Module: RR vs OR theo baseline risk — nhóm: association, status: ready */

EPI_MODULES.push({
  id: 'rr-vs-or',
  group: 'association',
  title: 'RR vs OR: khi nào OR phóng đại',
  summary: 'Vì sao odds ratio xấp xỉ risk ratio khi bệnh hiếm, nhưng phóng đại khi bệnh phổ biến.',
  intro: {
    plain: 'Có hai cách diễn tả "nguy cơ cao hơn bao nhiêu". "Nguy cơ tương đối" (RR) so sánh trực tiếp xác suất mắc bệnh giữa hai nhóm — dễ hiểu nhất. "Tỷ số chênh" (OR) so sánh theo một cách khác gọi là "odds", thường dùng trong một số loại nghiên cứu. Vấn đề: nhiều người đọc OR nhưng lại hiểu như thể nó là RR.',
    why: 'Khi bệnh hiếm, hai con số gần bằng nhau nên nhầm lẫn không hại gì. Nhưng khi bệnh phổ biến, OR lớn hơn RR khá nhiều — và nếu ai đó nói "nguy cơ cao gấp 6 lần" trong khi thực tế chỉ gấp 2 lần, thông điệp y tế công cộng bị thổi phồng. Đây là lỗi diễn giải rất thường gặp trên báo chí và cả trong bài báo khoa học.',
    example: 'Một nghiên cứu báo cáo OR = 6 cho một bệnh khá phổ biến. Nghe như yếu tố đó làm nguy cơ tăng gấp 6. Nhưng khi tính lại nguy cơ thật, có thể nó chỉ tăng gấp 2. Sự "phóng đại" này không phải do ai gian dối, mà do bản chất toán học của odds khi bệnh không còn hiếm.',
    howto: 'Đặt một mức nguy cơ tương đối cố định, rồi kéo thanh "nguy cơ nền" từ thấp (bệnh hiếm) đến cao (bệnh phổ biến). Quan sát đường OR tách dần khỏi đường RR khi bệnh trở nên phổ biến hơn.',
  },
  status: 'ready',
  render(root){
    root.innerHTML = `
      <div class="module-hero">
        <h2>Odds ratio và risk ratio — khi nào có thể coi chúng như nhau, khi nào thì không?</h2>
        <p>Trong nghiên cứu bệnh chứng, ta thường báo cáo <strong>odds ratio (OR)</strong> và diễn giải như <strong>risk ratio (RR)</strong>. Điều này chỉ đúng khi bệnh <strong>hiếm</strong>. Kéo thanh trượt để thấy OR bắt đầu phóng đại RR ra sao khi nguy cơ nền tăng lên.</p>
      </div>

      <div class="panel">
        <div class="presets">
          <span class="presets-label">Tình huống mẫu:</span>
          <button class="btn js-preset" data-r0="2" data-rr="2">Bệnh hiếm (2%)</button>
          <button class="btn js-preset" data-r0="20" data-rr="2">Bệnh phổ biến (20%)</button>
          <button class="btn js-preset" data-r0="40" data-rr="2">Rất phổ biến (40%)</button>
        </div>
        <div class="fields-row">
          <div class="field">
            <label>Nguy cơ nền <span class="hint">(risk ở nhóm không phơi nhiễm, %)</span></label>
            <input type="range" class="js-r0" min="1" max="45" value="10">
            <span class="value js-r0Out">10%</span>
          </div>
          <div class="field">
            <label>Risk Ratio thật <span class="hint">(RR đặt trước)</span></label>
            <input type="range" class="js-rr" min="1" max="3" step="0.1" value="2">
            <span class="value js-rrOut">2,0</span>
          </div>
        </div>
      </div>

      <div class="grid-two">
        <div class="panel">
          <p class="panel-eyebrow">So sánh RR và OR</p>
          <div class="risk-bars" style="margin-bottom:20px;">
            <div class="risk-bar-row">
              <span class="label">Nguy cơ — không phơi nhiễm</span>
              <div class="risk-bar-track"><div class="risk-bar-fill js-bar0" style="background:var(--steel);"></div></div>
              <span class="risk-bar-value js-bar0v">10%</span>
            </div>
            <div class="risk-bar-row">
              <span class="label">Nguy cơ — phơi nhiễm</span>
              <div class="risk-bar-track"><div class="risk-bar-fill js-bar1" style="background:var(--rose);"></div></div>
              <span class="risk-bar-value js-bar1v">20%</span>
            </div>
          </div>
          <div class="stat-cards">
            <div class="stat-card">
              <span class="stat-label">RR</span>
              <span class="stat-value js-rrVal" style="color:var(--steel);">2.00</span>
              <span class="stat-desc">Risk Ratio (cố định)</span>
            </div>
            <div class="stat-card">
              <span class="stat-label">OR</span>
              <span class="stat-value js-orVal c-fp">2.25</span>
              <span class="stat-desc">Odds Ratio</span>
            </div>
            <div class="stat-card">
              <span class="stat-label">OR / RR</span>
              <span class="stat-value js-ratioVal">1.13×</span>
              <span class="stat-desc">mức phóng đại</span>
            </div>
          </div>
        </div>

        <div class="panel">
          <p class="panel-eyebrow">OR theo nguy cơ nền (RR giữ nguyên)</p>
          <svg class="chart js-curve" viewBox="0 0 400 300" role="img" aria-label="OR theo nguy cơ nền"></svg>
          <div class="chart-legend">
            <span><i class="line line-steel"></i>RR (không đổi)</span>
            <span><i class="line" style="background:var(--rose);"></i>OR</span>
          </div>
        </div>
      </div>

      <div class="panel panel-narrative">
        <p class="narrative js-narrative" aria-live="polite"></p>
      </div>

      <details class="formula-box" style="margin-top:4px;">
        <summary>Xem công thức</summary>
        <pre>RR = p1 / p0
OR = [p1/(1−p1)] / [p0/(1−p0)]

p0 = nguy cơ nhóm không phơi nhiễm
p1 = nguy cơ nhóm phơi nhiễm = RR × p0

Khi p0, p1 → 0:  (1−p1) ≈ (1−p0) ≈ 1  ⇒  OR ≈ RR
Khi bệnh phổ biến: mẫu số co lại khác nhau ⇒ OR > RR (nếu RR>1)</pre>
      </details>
    `;

    const $ = sel => root.querySelector(sel);
    const $$ = sel => root.querySelectorAll(sel);

    function calc(p0, rr){
      let p1 = rr*p0;
      if(p1 >= 1) p1 = 0.999;
      const or = (p1/(1-p1)) / (p0/(1-p0));
      return { p1, or };
    }

    function drawCurve(curR0, rr){
      const W=400,H=300, mL=44,mR=16,mT=16,mB=40;
      const pw=W-mL-mR, ph=H-mT-mB;
      const maxR0=0.45;
      // trục y: OR, xác định max động theo rr
      const maxOR = Math.max(4, calc(maxR0, rr).or*1.05);
      const x = r => mL + (r/maxR0)*pw;
      const y = o => mT + (1 - (o-1)/(maxOR-1))*ph;  // bắt đầu từ 1

      let orPts='';
      for(let r=0.01; r<=maxR0; r+=0.005){
        orPts += x(r)+','+y(calc(r,rr).or)+' ';
      }
      // đường RR nằm ngang
      const rrY = y(rr);
      const xg=[0,0.15,0.30,0.45].map(r=>
        '<line x1="'+x(r)+'" y1="'+mT+'" x2="'+x(r)+'" y2="'+(H-mB)+'" stroke="#E4EAEA"/>'+
        '<text x="'+x(r)+'" y="'+(H-mB+16)+'" font-size="9.5" fill="#51666B" text-anchor="middle">'+(r*100)+'%</text>'
      ).join('');
      const yticks=[1, Math.round((1+maxOR)/2*10)/10, Math.round(maxOR*10)/10];
      const yg=yticks.map(o=>
        '<line x1="'+mL+'" y1="'+y(o)+'" x2="'+(W-mR)+'" y2="'+y(o)+'" stroke="#E4EAEA"/>'+
        '<text x="'+(mL-6)+'" y="'+(y(o)+3)+'" font-size="9.5" fill="#51666B" text-anchor="end">'+o.toFixed(1)+'</text>'
      ).join('');
      const cx=x(curR0);
      $('.js-curve').innerHTML = yg+xg+
        '<line x1="'+mL+'" y1="'+rrY+'" x2="'+(W-mR)+'" y2="'+rrY+'" stroke="#3E5C76" stroke-width="2" stroke-dasharray="5 4"/>'+
        '<polyline points="'+orPts+'" fill="none" stroke="#BD4257" stroke-width="2.5"/>'+
        '<line x1="'+cx+'" y1="'+mT+'" x2="'+cx+'" y2="'+(H-mB)+'" stroke="#152426" stroke-width="1" stroke-dasharray="3 3" opacity="0.5"/>'+
        '<circle cx="'+cx+'" cy="'+y(calc(curR0,rr).or)+'" r="4.5" fill="#BD4257" stroke="#fff" stroke-width="1.5"/>'+
        '<text x="'+(mL+4)+'" y="'+(mT+12)+'" font-size="10" fill="#51666B">OR</text>';
    }

    function render(){
      const p0 = parseInt($('.js-r0').value,10)/100;
      const rr = parseFloat($('.js-rr').value);
      $('.js-r0Out').textContent = Math.round(p0*100)+'%';
      $('.js-rrOut').textContent = rr.toFixed(1).replace('.',',');

      const { p1, or } = calc(p0, rr);
      const ratio = or/rr;

      $('.js-bar0').style.width = Math.min(100,p0*100)+'%';
      $('.js-bar1').style.width = Math.min(100,p1*100)+'%';
      $('.js-bar0v').textContent = Math.round(p0*100)+'%';
      $('.js-bar1v').textContent = Math.round(p1*100)+'%';

      $('.js-rrVal').textContent = rr.toFixed(2);
      $('.js-orVal').textContent = or.toFixed(2);
      $('.js-ratioVal').textContent = ratio.toFixed(2)+'×';

      drawCurve(p0, rr);

      const pctOver = Math.round((ratio-1)*100);
      let msg;
      if(p0 <= 0.05){
        msg = 'Với nguy cơ nền chỉ <b class="highlight-text">'+Math.round(p0*100)+'%</b> (bệnh hiếm), OR = '+or.toFixed(2)+
              ' rất gần RR = '+rr.toFixed(2)+' (chênh '+pctOver+'%). Ở vùng này, diễn giải OR như RR là <b class="highlight-text">chấp nhận được</b>.';
      } else {
        msg = 'Với nguy cơ nền <b class="warn-text">'+Math.round(p0*100)+'%</b> (bệnh phổ biến), OR = '+or.toFixed(2)+
              ' đã <b class="warn-text">phóng đại</b> RR = '+rr.toFixed(2)+' tới '+pctOver+'%. Diễn giải OR như "nguy cơ cao gấp '+or.toFixed(1)+
              ' lần" là <b class="warn-text">sai lệch</b> — nguy cơ thật chỉ cao gấp '+rr.toFixed(1)+' lần.';
      }
      $('.js-narrative').innerHTML = msg;
    }

    $$('.js-preset').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        $('.js-r0').value = btn.dataset.r0;
        $('.js-rr').value = btn.dataset.rr;
        render();
      });
    });
    [$('.js-r0'), $('.js-rr')].forEach(s => s.addEventListener('input', render));
    render();
  }
});
