/* Module: Nghịch lý PPV/NPV theo tỷ lệ hiện mắc — nhóm: screening, status: ready */

/* ---------------------------------------------------------------------
   MODULE 1 — Nghịch lý PPV/NPV theo tỷ lệ hiện mắc  (status: ready)
   --------------------------------------------------------------------- */
EPI_MODULES.push({
  id: 'ppv-npv-prevalence',
  group: 'screening',
  title: 'Nghịch lý PPV/NPV theo tỷ lệ hiện mắc',
  summary: 'Vì sao một xét nghiệm chính xác vẫn có thể cho kết quả dương tính sai nhiều hơn đúng.',
  intro: {
    plain: 'Khi một xét nghiệm báo bạn "dương tính" (có bệnh), câu hỏi thật sự quan trọng là: khả năng bạn THỰC SỰ mắc bệnh là bao nhiêu? Con số đó gọi là "giá trị tiên đoán dương" (PPV). Điều bất ngờ là nó không chỉ phụ thuộc vào độ tốt của xét nghiệm, mà còn phụ thuộc rất mạnh vào việc bệnh đó phổ biến hay hiếm gặp trong nhóm được xét nghiệm.',
    why: 'Đây là một trong những điều gây hiểu lầm nhất trong y học. Bác sĩ, bệnh nhân, thậm chí báo chí thường tin rằng "xét nghiệm chính xác 99%" nghĩa là kết quả dương tính gần như chắc chắn đúng. Với bệnh hiếm, điều đó hoàn toàn sai — phần lớn kết quả dương tính có thể là báo động nhầm, gây lo lắng và can thiệp không cần thiết.',
    example: 'Sàng lọc một bệnh hiếm (chỉ 1 trong 1000 người mắc) bằng xét nghiệm rất tốt vẫn có thể cho ra: cứ 100 người nhận kết quả dương tính thì chỉ vài người thực sự có bệnh, còn lại là dương tính giả. Vì người khỏe quá đông, ngay cả một tỷ lệ nhỏ báo nhầm cũng tạo ra số lượng dương tính giả áp đảo.',
    howto: 'Kéo thanh "tỷ lệ hiện mắc" để giả lập bệnh hiếm hay phổ biến, và hai thanh còn lại để chỉnh độ tốt của xét nghiệm. Quan sát 100 người dạng chấm tròn được phân loại ra sao, và để ý PPV thay đổi mạnh thế nào chỉ khi bạn đổi mức độ phổ biến của bệnh.',
  },
  status: 'ready',
  render(root){
    root.innerHTML = `
      <div class="module-hero">
        <h2>Xét nghiệm chính xác 90% — vậy tại sao kết quả dương tính của bạn có thể sai nhiều hơn đúng?</h2>
        <p>Kéo các thanh trượt để thay đổi <strong>tỷ lệ hiện mắc</strong>, <strong>độ nhạy</strong> và <strong>độ đặc hiệu</strong>, rồi quan sát Giá trị tiên đoán dương (PPV) thay đổi.</p>
      </div>

      <div class="panel">
        <div class="presets">
          <span class="presets-label">Tình huống mẫu:</span>
          <button class="btn js-preset" data-preset="rare">Ung thư hiếm gặp</button>
          <button class="btn js-preset" data-preset="outbreak">Dịch bệnh đang bùng phát</button>
          <button class="btn js-preset" data-preset="perfect">Xét nghiệm gần như hoàn hảo</button>
          <button class="btn js-preset" data-preset="default">Đặt lại</button>
        </div>
        <div class="fields-row">
          <div class="field">
            <label>Tỷ lệ hiện mắc <span class="hint">(Prevalence)</span></label>
            <input type="range" class="js-prev" min="1" max="50" value="10">
            <span class="value js-prevOut">10%</span>
          </div>
          <div class="field">
            <label>Độ nhạy <span class="hint">(Sensitivity)</span></label>
            <input type="range" class="js-se" min="50" max="99" value="90">
            <span class="value js-seOut">90%</span>
          </div>
          <div class="field">
            <label>Độ đặc hiệu <span class="hint">(Specificity)</span></label>
            <input type="range" class="js-sp" min="50" max="99" value="90">
            <span class="value js-spOut">90%</span>
          </div>
        </div>
      </div>

      <div class="grid-two">
        <div class="panel">
          <p class="panel-eyebrow">Quần thể được xét nghiệm · N = 100</p>
          <div class="pop-groups">
            <div class="pop-group">
              <h3>Có bệnh <span class="count js-dCount">n = 10</span></h3>
              <div class="icon-array js-diseasedGrid"></div>
            </div>
            <div class="pop-group">
              <h3>Không có bệnh <span class="count js-hCount">n = 90</span></h3>
              <div class="icon-array js-healthyGrid"></div>
            </div>
          </div>
          <ul class="legend">
            <li><i class="dot bg-tp"></i> Dương tính thật — TP</li>
            <li><i class="dot bg-fn"></i> Âm tính giả, bỏ sót ca bệnh — FN</li>
            <li><i class="dot bg-tn"></i> Âm tính thật — TN</li>
            <li><i class="dot bg-fp"></i> Dương tính giả, báo động nhầm — FP</li>
            <li><i class="dot ring-positive" style="background:var(--card);"></i> Viền nét đứt = xét nghiệm cho kết quả <strong>dương tính</strong></li>
          </ul>
        </div>

        <div class="panel">
          <p class="panel-eyebrow">Bảng 2×2</p>
          <table class="data-table">
            <thead><tr><th></th><th>Thực sự có bệnh</th><th>Thực sự khỏe mạnh</th><th>Tổng</th></tr></thead>
            <tbody>
              <tr>
                <td class="rowlabel">XN dương tính</td>
                <td class="num c-tp js-tpCell">9</td>
                <td class="num c-fp js-fpCell">9</td>
                <td class="num total js-posTotal">18</td>
              </tr>
              <tr>
                <td class="rowlabel">XN âm tính</td>
                <td class="num c-fn js-fnCell">1</td>
                <td class="num c-tn js-tnCell">81</td>
                <td class="num total js-negTotal">82</td>
              </tr>
              <tr>
                <td class="rowlabel">Tổng</td>
                <td class="num total js-dTotal">10</td>
                <td class="num total js-hTotal">90</td>
                <td class="num total">100</td>
              </tr>
            </tbody>
          </table>
          <div class="stat-cards">
            <div class="stat-card">
              <span class="stat-label">PPV</span>
              <span class="stat-value c-tp js-ppvValue">50.0%</span>
              <span class="stat-desc">trong số XN dương tính, tỷ lệ thực sự mắc bệnh</span>
            </div>
            <div class="stat-card">
              <span class="stat-label">NPV</span>
              <span class="stat-value c-tn js-npvValue">98.8%</span>
              <span class="stat-desc">trong số XN âm tính, tỷ lệ thực sự khỏe mạnh</span>
            </div>
          </div>
          <details class="formula-box">
            <summary>Xem công thức (định lý Bayes)</summary>
            <pre>PPV = (Se × Prev) / [Se × Prev + (1 − Sp) × (1 − Prev)]
NPV = (Sp × (1 − Prev)) / [Sp × (1 − Prev) + (1 − Se) × Prev]</pre>
          </details>
        </div>
      </div>

      <div class="panel panel-narrative">
        <p class="narrative js-narrative" aria-live="polite"></p>
      </div>

      <div class="panel">
        <p class="panel-eyebrow">PPV &amp; NPV thay đổi theo tỷ lệ hiện mắc (Se, Sp giữ nguyên)</p>
        <svg class="chart js-chart" viewBox="0 0 600 250" role="img" aria-label="Biểu đồ PPV và NPV theo tỷ lệ hiện mắc"></svg>
        <div class="chart-legend">
          <span><i class="line line-teal"></i>PPV</span>
          <span><i class="line line-steel"></i>NPV</span>
        </div>
      </div>
    `;

    const $  = sel => root.querySelector(sel);
    const $$ = sel => root.querySelectorAll(sel);

    function buildIconGrid(container, counts){
      const list = [];
      Object.keys(counts).forEach(cls => { for(let i=0;i<counts[cls];i++) list.push(cls); });
      EpiUtils.shuffle(list);
      container.innerHTML = list.map(cls => `<span class="icon-dot ${cls}"></span>`).join('');
    }
    function ppvAt(pPercent, se, sp){
      const p = pPercent/100, num = se*p, den = se*p + (1-sp)*(1-p);
      return den === 0 ? 0 : num/den;
    }
    function npvAt(pPercent, se, sp){
      const p = pPercent/100, num = sp*(1-p), den = sp*(1-p) + (1-se)*p;
      return den === 0 ? 0 : num/den;
    }
    function drawChart(prevalence, se, sp){
      const W=600,H=250, mL=42,mR=16,mT=16,mB=32;
      const pw=W-mL-mR, ph=H-mT-mB;
      const x = p => mL + (p/100)*pw;
      const y = v => mT + (1-v)*ph;
      let ppvPts='', npvPts='';
      for(let p=1;p<=99;p++){
        ppvPts += x(p)+','+y(ppvAt(p,se,sp))+' ';
        npvPts += x(p)+','+y(npvAt(p,se,sp))+' ';
      }
      const xgrid=[0,25,50,75,100].map(p=>
        '<line x1="'+x(p)+'" y1="'+mT+'" x2="'+x(p)+'" y2="'+(H-mB)+'" stroke="#E4EAEA" stroke-width="1"/>'+
        '<text x="'+x(p)+'" y="'+(H-mB+16)+'" font-size="9.5" fill="#51666B" text-anchor="middle">'+p+'%</text>'
      ).join('');
      const ygrid=[0,50,100].map(v=>
        '<line x1="'+mL+'" y1="'+y(v/100)+'" x2="'+(W-mR)+'" y2="'+y(v/100)+'" stroke="#E4EAEA" stroke-width="1"/>'+
        '<text x="'+(mL-6)+'" y="'+(y(v/100)+3)+'" font-size="9.5" fill="#51666B" text-anchor="end">'+v+'%</text>'
      ).join('');
      const curPPV=ppvAt(prevalence,se,sp), curNPV=npvAt(prevalence,se,sp), cx=x(prevalence);
      $('.js-chart').innerHTML =
        ygrid + xgrid +
        '<line x1="'+cx+'" y1="'+mT+'" x2="'+cx+'" y2="'+(H-mB)+'" stroke="#152426" stroke-width="1" stroke-dasharray="4 3" opacity="0.55"/>'+
        '<polyline points="'+ppvPts+'" fill="none" stroke="#0E8A82" stroke-width="2.5"/>'+
        '<polyline points="'+npvPts+'" fill="none" stroke="#3E5C76" stroke-width="2.5"/>'+
        '<circle cx="'+cx+'" cy="'+y(curPPV)+'" r="4.5" fill="#0E8A82" stroke="#fff" stroke-width="1.5"/>'+
        '<circle cx="'+cx+'" cy="'+y(curNPV)+'" r="4.5" fill="#3E5C76" stroke="#fff" stroke-width="1.5"/>';
    }

    function render(){
      const prevalence = parseInt($('.js-prev').value,10);
      const sePct = parseInt($('.js-se').value,10);
      const spPct = parseInt($('.js-sp').value,10);
      const se = sePct/100, sp = spPct/100;

      $('.js-prevOut').textContent = prevalence+'%';
      $('.js-seOut').textContent = sePct+'%';
      $('.js-spOut').textContent = spPct+'%';

      const D = prevalence, H = 100-D;
      const TP = Math.round(D*se), FN = D-TP;
      const TN = Math.round(H*sp), FP = H-TN;

      $('.js-dCount').textContent = 'n = '+D;
      $('.js-hCount').textContent = 'n = '+H;
      buildIconGrid($('.js-diseasedGrid'), {'bg-tp ring-positive':TP, 'bg-fn':FN});
      buildIconGrid($('.js-healthyGrid'), {'bg-tn':TN, 'bg-fp ring-positive':FP});

      $('.js-tpCell').textContent = TP;
      $('.js-fpCell').textContent = FP;
      $('.js-fnCell').textContent = FN;
      $('.js-tnCell').textContent = TN;
      $('.js-posTotal').textContent = TP+FP;
      $('.js-negTotal').textContent = FN+TN;
      $('.js-dTotal').textContent = D;
      $('.js-hTotal').textContent = H;

      const ppv = (TP+FP)===0 ? 0 : TP/(TP+FP);
      const npv = (TN+FN)===0 ? 0 : TN/(TN+FN);
      $('.js-ppvValue').textContent = EpiUtils.pct(ppv);
      $('.js-npvValue').textContent = EpiUtils.pct(npv);

      const warn = ppv < 0.7 ? 'warn-text' : 'highlight-text';
      $('.js-narrative').innerHTML =
        'Trong 100 người được xét nghiệm, <b class="highlight-text">'+D+'</b> người thực sự mắc bệnh. '+
        'Xét nghiệm phát hiện đúng <b class="highlight-text">'+TP+'</b> người, nhưng bỏ sót <b class="warn-text">'+FN+'</b> người (âm tính giả). '+
        'Trong <b class="highlight-text">'+H+'</b> người khỏe mạnh, xét nghiệm báo nhầm dương tính cho <b class="warn-text">'+FP+'</b> người. '+
        'Kết quả: trong tổng số <b class="highlight-text">'+(TP+FP)+'</b> người có kết quả dương tính, chỉ <b class="'+warn+'">'+EpiUtils.pct(ppv)+'</b> là thực sự mắc bệnh.';

      drawChart(prevalence, se, sp);
    }

    const presets = {
      rare:    {prev:1,  se:90, sp:90},
      outbreak:{prev:40, se:90, sp:90},
      perfect: {prev:5,  se:99, sp:99},
      default: {prev:10, se:90, sp:90},
    };
    $$('.js-preset').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const p = presets[btn.dataset.preset];
        $('.js-prev').value=p.prev; $('.js-se').value=p.se; $('.js-sp').value=p.sp;
        render();
      });
    });
    [$('.js-prev'), $('.js-se'), $('.js-sp')].forEach(s => s.addEventListener('input', render));
    render();
  }
});
