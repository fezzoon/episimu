/* Module: Độ nhạy / độ đặc hiệu theo ngưỡng — nhóm: screening, status: ready */

EPI_MODULES.push({
  id: 'sensitivity-specificity',
  group: 'screening',
  title: 'Độ nhạy / độ đặc hiệu theo ngưỡng',
  summary: 'Đánh đổi giữa độ nhạy và độ đặc hiệu khi dịch chuyển ngưỡng chẩn đoán, kèm đường ROC.',
  intro: {
    plain: 'Nhiều xét nghiệm không cho kết quả "có/không" ngay, mà cho một con số (ví dụ mức đường huyết), rồi ta phải chọn một "ngưỡng": trên ngưỡng thì gọi là dương tính. "Độ nhạy" là khả năng xét nghiệm bắt đúng người có bệnh; "độ đặc hiệu" là khả năng nó xác nhận đúng người khỏe.',
    why: 'Điều cốt lõi người mới cần hiểu: không thể vừa tăng cả hai chỉ bằng cách đổi ngưỡng. Hạ ngưỡng để bắt được nhiều ca bệnh hơn (độ nhạy tăng) thì sẽ báo nhầm nhiều người khỏe hơn (độ đặc hiệu giảm), và ngược lại. Chọn ngưỡng ở đâu là một quyết định có hậu quả thật, tùy vào việc bỏ sót bệnh hay báo nhầm — cái nào nguy hiểm hơn.',
    example: 'Với máy báo cháy: chỉnh quá nhạy thì nó kêu inh ỏi cả khi chỉ nướng bánh mì (nhiều báo động giả); chỉnh quá "trơ" thì có khói thật cũng không kêu (bỏ sót nguy hiểm). Xét nghiệm y khoa đối mặt đúng sự đánh đổi này khi chọn ngưỡng.',
    howto: 'Kéo thanh ngưỡng và quan sát hai đường phân phối (người khỏe và người bệnh) chồng lấn nhau. Khi bạn dịch ngưỡng, để ý độ nhạy và độ đặc hiệu thay đổi ngược chiều nhau, và điểm tương ứng di chuyển trên đường cong ROC.',
  },
  status: 'ready',
  render(root){
    // Hai phân phối chuẩn chồng lấn: người khỏe N(40,10), người bệnh N(60,10)
    const MU_H = 40, MU_D = 60, SD = 10;

    root.innerHTML = `
      <div class="module-hero">
        <h2>Vì sao không thể vừa tăng độ nhạy vừa tăng độ đặc hiệu chỉ bằng cách đổi ngưỡng?</h2>
        <p>Mọi xét nghiệm định lượng đều phải chọn một <strong>ngưỡng</strong> để phân loại dương/âm tính. Vì phân phối kết quả của người khỏe và người bệnh <strong>chồng lấn</strong> nhau, dịch ngưỡng để bắt thêm ca bệnh (tăng độ nhạy) luôn kéo theo nhiều dương tính giả hơn (giảm độ đặc hiệu).</p>
      </div>

      <div class="panel">
        <div class="presets">
          <span class="presets-label">Ưu tiên:</span>
          <button class="btn js-preset" data-t="42">Tầm soát (bắt hết ca bệnh)</button>
          <button class="btn js-preset" data-t="50">Cân bằng</button>
          <button class="btn js-preset" data-t="58">Khẳng định (tránh dương giả)</button>
        </div>
        <div class="field">
          <label>Ngưỡng chẩn đoán <span class="hint">(≥ ngưỡng → dương tính)</span></label>
          <input type="range" class="js-thresh" min="25" max="75" step="1" value="50">
          <span class="value js-threshOut">50</span>
        </div>
      </div>

      <div class="grid-two">
        <div class="panel">
          <p class="panel-eyebrow">Hai phân phối &amp; ngưỡng</p>
          <svg class="chart js-dist" viewBox="0 0 400 240" role="img" aria-label="Phân phối khỏe và bệnh với ngưỡng"></svg>
          <div class="chart-legend">
            <span><i class="line" style="background:var(--steel);"></i>người khỏe</span>
            <span><i class="line" style="background:var(--rose);"></i>người bệnh</span>
          </div>
        </div>

        <div class="panel">
          <p class="panel-eyebrow">Kết quả tại ngưỡng này</p>
          <div class="stat-cards">
            <div class="stat-card">
              <span class="stat-label">ĐỘ NHẠY (Se)</span>
              <span class="stat-value c-tp js-se">84.1%</span>
              <span class="stat-desc">bắt đúng ca bệnh</span>
            </div>
            <div class="stat-card">
              <span class="stat-label">ĐỘ ĐẶC HIỆU (Sp)</span>
              <span class="stat-value js-sp" style="color:var(--steel);">84.1%</span>
              <span class="stat-desc">loại đúng người khỏe</span>
            </div>
          </div>
          <p class="panel-eyebrow" style="margin-top:16px;">Đường cong ROC</p>
          <svg class="chart js-roc" viewBox="0 0 240 240" role="img" aria-label="Đường cong ROC"></svg>
        </div>
      </div>

      <div class="panel panel-narrative">
        <p class="narrative js-narrative" aria-live="polite"></p>
      </div>

      <details class="formula-box" style="margin-top:4px;">
        <summary>Xem công thức</summary>
        <pre>Se = P(kết quả ≥ ngưỡng | thực sự có bệnh)
Sp = P(kết quả <  ngưỡng | thực sự khỏe mạnh)

Giảm ngưỡng → Se ↑, Sp ↓  (bắt nhiều ca hơn, nhiều dương giả hơn)
Tăng ngưỡng → Se ↓, Sp ↑
ROC: đường Se theo (1 − Sp) khi quét mọi ngưỡng.</pre>
      </details>
    `;

    const $ = sel => root.querySelector(sel);
    const $$ = sel => root.querySelectorAll(sel);

    function erf(x){
      // xấp xỉ Abramowitz-Stegun 7.1.26
      const t = 1/(1+0.3275911*Math.abs(x));
      const y = 1 - (((((1.061405429*t - 1.453152027)*t) + 1.421413741)*t - 0.284496736)*t + 0.254829592)*t*Math.exp(-x*x);
      return x>=0 ? y : -y;
    }
    function normcdf(x, mu, sd){ return 0.5*(1+erf((x-mu)/(sd*Math.SQRT2))); }
    function normpdf(x, mu, sd){ return Math.exp(-0.5*Math.pow((x-mu)/sd,2))/(sd*Math.sqrt(2*Math.PI)); }

    function seAt(t){ return 1 - normcdf(t, MU_D, SD); }
    function spAt(t){ return normcdf(t, MU_H, SD); }

    function drawDist(t){
      const W=400,H=240, mL=20,mR=16,mT=16,mB=30;
      const pw=W-mL-mR, ph=H-mT-mB;
      const xMin=10, xMax=90;
      const x = v => mL + ((v-xMin)/(xMax-xMin))*pw;
      const peak = normpdf(MU_H, MU_H, SD);
      const y = d => mT + (1 - d/peak)*ph*0.92;
      function curve(mu){
        let p='';
        for(let v=xMin; v<=xMax; v+=1){ p += x(v)+','+y(normpdf(v,mu,SD))+' '; }
        return p;
      }
      // vùng tô: dương tính giả (khỏe ≥ t) và âm tính giả (bệnh < t)
      function fillArea(mu, from, to, color, op){
        let p='M '+x(from)+' '+y(0);
        for(let v=from; v<=to; v+=1){ p += ' L '+x(v)+' '+y(normpdf(v,mu,SD)); }
        p += ' L '+x(to)+' '+y(0)+' Z';
        return '<path d="'+p+'" fill="'+color+'" opacity="'+op+'"/>';
      }
      $('.js-dist').innerHTML =
        fillArea(MU_H, t, xMax, '#BD4257', 0.18) +   // FP: khỏe nhưng ≥ ngưỡng
        fillArea(MU_D, xMin, t, '#D97D3D', 0.22) +   // FN: bệnh nhưng < ngưỡng
        '<polyline points="'+curve(MU_H)+'" fill="none" stroke="#3E5C76" stroke-width="2"/>'+
        '<polyline points="'+curve(MU_D)+'" fill="none" stroke="#BD4257" stroke-width="2"/>'+
        '<line x1="'+x(t)+'" y1="'+mT+'" x2="'+x(t)+'" y2="'+(H-mB)+'" stroke="#152426" stroke-width="1.5" stroke-dasharray="4 3"/>'+
        '<text x="'+x(t)+'" y="'+(mT+10)+'" font-size="10" fill="#152426" text-anchor="middle">ngưỡng '+t+'</text>'+
        '<text x="'+x(xMax)+'" y="'+(H-mB+14)+'" font-size="9" fill="#51666B" text-anchor="end">chỉ số xét nghiệm →</text>';
    }

    function drawROC(curT){
      const W=240,H=240, m=34;
      const pw=W-m-14, ph=H-m-14;
      const x = fpr => m + fpr*pw;
      const y = tpr => (H-m) - tpr*ph;
      let pts='';
      for(let t=90; t>=10; t-=1){
        pts += x(1-spAt(t))+','+y(seAt(t))+' ';
      }
      const cx=x(1-spAt(curT)), cy=y(seAt(curT));
      $('.js-roc').innerHTML =
        '<line x1="'+m+'" y1="'+(H-m)+'" x2="'+(W-14)+'" y2="'+(H-m)+'" stroke="#51666B"/>'+
        '<line x1="'+m+'" y1="'+(H-m)+'" x2="'+m+'" y2="14" stroke="#51666B"/>'+
        '<line x1="'+m+'" y1="'+(H-m)+'" x2="'+(W-14)+'" y2="14" stroke="#CBD5D5" stroke-dasharray="3 3"/>'+
        '<polyline points="'+pts+'" fill="none" stroke="#0E8A82" stroke-width="2.5"/>'+
        '<circle cx="'+cx+'" cy="'+cy+'" r="4.5" fill="#0E8A82" stroke="#fff" stroke-width="1.5"/>'+
        '<text x="'+(m+pw/2)+'" y="'+(H-8)+'" font-size="9" fill="#51666B" text-anchor="middle">1 − Sp</text>'+
        '<text x="12" y="'+(14+ph/2)+'" font-size="9" fill="#51666B" text-anchor="middle" transform="rotate(-90 12 '+(14+ph/2)+')">Se</text>';
    }

    function render(){
      const t = parseInt($('.js-thresh').value,10);
      $('.js-threshOut').textContent = t;
      const se = seAt(t), sp = spAt(t);
      $('.js-se').textContent = (se*100).toFixed(1)+'%';
      $('.js-sp').textContent = (sp*100).toFixed(1)+'%';
      drawDist(t);
      drawROC(t);

      let msg;
      if(se > sp + 0.15){
        msg = 'Ngưỡng thấp: độ nhạy cao (<b class="highlight-text">'+(se*100).toFixed(1)+'%</b>) nhưng độ đặc hiệu chỉ '+(sp*100).toFixed(1)+
              '% — phù hợp <b class="highlight-text">tầm soát</b> (không muốn bỏ sót ca bệnh), chấp nhận nhiều dương tính giả cần xét nghiệm khẳng định sau.';
      } else if(sp > se + 0.15){
        msg = 'Ngưỡng cao: độ đặc hiệu cao (<b class="highlight-text">'+(sp*100).toFixed(1)+'%</b>) nhưng độ nhạy chỉ '+(se*100).toFixed(1)+
              '% — phù hợp <b class="highlight-text">khẳng định chẩn đoán</b> (tránh chẩn đoán nhầm người khỏe), nhưng bỏ sót nhiều ca bệnh.';
      } else {
        msg = 'Ngưỡng cân bằng: độ nhạy '+(se*100).toFixed(1)+'% và độ đặc hiệu '+(sp*100).toFixed(1)+
              '% xấp xỉ nhau. Việc chọn ngưỡng "tốt nhất" phụ thuộc <b class="highlight-text">hậu quả</b> của bỏ sót ca bệnh so với báo động nhầm, không có đáp án chung.';
      }
      $('.js-narrative').innerHTML = msg;
    }

    $$('.js-preset').forEach(btn=>{
      btn.addEventListener('click', ()=>{ $('.js-thresh').value = btn.dataset.t; render(); });
    });
    $('.js-thresh').addEventListener('input', render);
    render();
  }
});
