/* Module: Điểm xu hướng (Propensity Score) — nhóm: causal, status: ready */

EPI_MODULES.push({
  id: 'propensity-score',
  group: 'causal',
  title: 'Điểm xu hướng: làm cho hai nhóm so sánh được',
  summary: 'Cách ghép cặp theo xác suất được điều trị để cân bằng các đặc điểm nền giữa hai nhóm.',
  status: 'ready',
  intro: {
    plain: 'Trong nghiên cứu quan sát, người được điều trị và người không thường đã khác nhau sẵn (ví dụ: người bệnh nặng hơn hay được cho thuốc mạnh hơn). So sánh trực tiếp là không công bằng. "Điểm xu hướng" là xác suất mỗi người được điều trị dựa trên đặc điểm của họ — dùng nó để ghép mỗi người điều trị với một người không điều trị nhưng có đặc điểm tương tự.',
    why: 'Đây là công cụ phổ biến để xử lý nhiễu trong dữ liệu quan sát (khi không thể làm thử nghiệm ngẫu nhiên). Nếu hai nhóm được cân bằng về mọi đặc điểm quan trọng, phần khác biệt còn lại về kết cục có thể quy cho can thiệp. Hiểu nó giúp bạn đọc các nghiên cứu dùng "ghép cặp điểm xu hướng" và biết khi nào kết quả đáng tin.',
    example: 'So sánh hiệu quả của phẫu thuật so với điều trị nội khoa: bệnh nhân được mổ thường trẻ và khỏe hơn. Nếu chỉ so sánh thô, phẫu thuật trông "tốt" chỉ vì bệnh nhân của nó vốn khỏe hơn. Ghép mỗi ca mổ với một ca nội khoa có cùng tuổi, cùng độ nặng... rồi mới so sánh — đó là ý tưởng của điểm xu hướng.',
    howto: 'Biểu đồ cho thấy phân bố một đặc điểm nền (ví dụ tuổi) ở hai nhóm. Ban đầu hai nhóm lệch nhau (mất cân bằng). Bật "ghép cặp theo điểm xu hướng" và xem hai phân bố trở nên chồng khít — nghĩa là sau ghép cặp, hai nhóm đã tương đương về đặc điểm này.',
  },
  render(root){
    root.innerHTML = `
      <div class="module-hero">
        <h2>Nếu người được điều trị vốn đã khác người không điều trị, so sánh thẳng là không công bằng</h2>
        <p>Điểm xu hướng là xác suất một người được điều trị dựa trên đặc điểm nền của họ. Ghép cặp theo điểm này giúp hai nhóm trở nên tương đương, để phần khác biệt còn lại về kết cục có thể quy cho chính can thiệp.</p>
      </div>

      <div class="panel">
        <div class="presets">
          <button class="btn btn-primary js-toggle-match">Bật ghép cặp theo điểm xu hướng</button>
          <button class="btn js-reset">Về dữ liệu thô</button>
        </div>
        <p style="font-size:12.5px;color:var(--ink-soft);margin:0;">Ban đầu hai nhóm mất cân bằng về đặc điểm nền. Ghép cặp làm chúng chồng khít.</p>
      </div>

      <div class="panel">
        <p class="panel-eyebrow js-plotLabel">Phân bố đặc điểm nền (tuổi) theo nhóm</p>
        <svg class="chart js-dist" viewBox="0 0 640 280" role="img" aria-label="Phân bố đặc điểm hai nhóm"></svg>
        <div class="chart-legend">
          <span><i class="line" style="background:var(--teal);"></i>nhóm điều trị</span>
          <span><i class="line line-steel"></i>nhóm chứng</span>
        </div>
      </div>

      <div class="grid-two">
        <div class="panel">
          <p class="panel-eyebrow">Mức cân bằng</p>
          <div class="risk-bars">
            <div class="risk-bar-row">
              <span class="label">Tuổi TB nhóm điều trị</span>
              <div class="risk-bar-track"><div class="risk-bar-fill js-barT" style="background:var(--teal);"></div></div>
              <span class="risk-bar-value js-barTv">—</span>
            </div>
            <div class="risk-bar-row">
              <span class="label">Tuổi TB nhóm chứng</span>
              <div class="risk-bar-track"><div class="risk-bar-fill js-barC" style="background:var(--steel);"></div></div>
              <span class="risk-bar-value js-barCv">—</span>
            </div>
          </div>
          <div class="stat-card" style="margin-top:12px;">
            <span class="stat-label">CHÊNH LỆCH TUỔI TRUNG BÌNH</span>
            <span class="stat-value js-diff">—</span>
            <span class="stat-desc">càng gần 0 càng cân bằng tốt</span>
          </div>
        </div>
        <div class="panel">
          <p class="panel-eyebrow">Cái giá của ghép cặp</p>
          <div class="stat-card">
            <span class="stat-label">CỠ MẪU DÙNG ĐƯỢC</span>
            <span class="stat-value js-nused" style="color:var(--steel);">—</span>
            <span class="stat-desc">ghép cặp có thể loại bỏ người không tìm được cặp tương đương</span>
          </div>
          <p class="narrative" style="font-size:13px;margin-top:10px;color:var(--ink-soft);">Ghép cặp cải thiện cân bằng nhưng thường giảm cỡ mẫu, và chỉ cân bằng được những đặc điểm ĐÃ ĐO. Yếu tố nhiễu không đo được vẫn có thể còn lại.</p>
        </div>
      </div>

      <div class="panel panel-narrative">
        <p class="narrative js-narrative" aria-live="polite"></p>
      </div>
    `;

    const $ = sel => root.querySelector(sel);
    const $$ = sel => root.querySelectorAll(sel);

    // Dữ liệu tuổi cố định: nhóm điều trị lệch trẻ hơn (mất cân bằng)
    // nhóm chứng lệch già hơn. Sau ghép cặp: lấy vùng chồng lấn.
    const treatAges = [32,35,36,38,38,40,41,42,43,45,46,48,50,52,55];
    const ctrlAges  = [40,42,44,45,47,48,50,51,53,55,57,58,60,62,65];

    let matched = false;

    function histData(ages){
      // bins 30-70, mỗi bin 5 năm
      const bins = {};
      for(let b=30;b<70;b+=5) bins[b]=0;
      ages.forEach(a=>{ const b=Math.floor(a/5)*5; if(bins[b]!==undefined) bins[b]++; });
      return bins;
    }

    function getGroups(){
      if(!matched) return { t:treatAges, c:ctrlAges };
      // ghép cặp đơn giản: chỉ giữ tuổi trong vùng chồng lấn [40,55]
      const lo=40, hi=55;
      return {
        t: treatAges.filter(a=>a>=lo && a<=hi),
        c: ctrlAges.filter(a=>a>=lo && a<=hi),
      };
    }

    function drawDist(){
      const {t,c} = getGroups();
      const tb=histData(t), cb=histData(c);
      const W=640,H=280, mL=40,mR=16,mT=16,mB=40;
      const pw=W-mL-mR, ph=H-mT-mB;
      const bins=Object.keys(tb).map(Number).sort((a,b)=>a-b);
      const maxCount=Math.max(1,...bins.map(b=>Math.max(tb[b],cb[b])));
      const bw=pw/bins.length;
      const y=v=>mT+(1-v/maxCount)*ph;
      let bars='';
      bins.forEach((b,i)=>{
        const x0=mL+i*bw;
        // treat bar (trái), ctrl bar (phải) trong mỗi bin
        const th=(tb[b]/maxCount)*ph, ch=(cb[b]/maxCount)*ph;
        bars += '<rect x="'+(x0+bw*0.12)+'" y="'+(mT+ph-th)+'" width="'+(bw*0.35)+'" height="'+th+'" fill="#0E8A82" opacity="0.8"/>';
        bars += '<rect x="'+(x0+bw*0.53)+'" y="'+(mT+ph-ch)+'" width="'+(bw*0.35)+'" height="'+ch+'" fill="#3E5C76" opacity="0.7"/>';
        bars += '<text x="'+(x0+bw/2)+'" y="'+(H-mB+15)+'" font-size="9" fill="#51666B" text-anchor="middle">'+b+'</text>';
      });
      $('.js-dist').innerHTML = bars +
        '<text x="'+(mL+pw/2)+'" y="'+(H-4)+'" font-size="10" fill="#51666B" text-anchor="middle">Tuổi</text>';
    }

    function mean(arr){ return arr.length ? arr.reduce((a,b)=>a+b,0)/arr.length : 0; }

    function render(){
      const {t,c} = getGroups();
      drawDist();
      const mt=mean(t), mc=mean(c), diff=Math.abs(mt-mc);
      // thanh: chuẩn hóa tuổi 30-70 → %
      const norm=v=>((v-30)/40)*100;
      $('.js-barT').style.width=norm(mt)+'%';
      $('.js-barC').style.width=norm(mc)+'%';
      $('.js-barTv').textContent=mt.toFixed(1);
      $('.js-barCv').textContent=mc.toFixed(1);
      $('.js-diff').textContent=diff.toFixed(1)+' năm';
      $('.js-nused').textContent=(t.length+c.length)+' / '+(treatAges.length+ctrlAges.length);

      $('.js-plotLabel').textContent = matched
        ? 'Phân bố sau ghép cặp (chỉ giữ vùng tuổi chồng lấn)'
        : 'Phân bố đặc điểm nền (tuổi) — dữ liệu thô';

      $('.js-toggle-match').textContent = matched
        ? 'Đang ghép cặp — bấm để xem lại dữ liệu thô'
        : 'Bật ghép cặp theo điểm xu hướng';

      if(matched){
        $('.js-narrative').innerHTML =
          'Sau ghép cặp, chênh lệch tuổi trung bình giảm còn <b class="highlight-text">'+diff.toFixed(1)+' năm</b> — hai nhóm giờ tương đương về tuổi, '+
          'nên so sánh kết cục trở nên công bằng hơn. Đổi lại, cỡ mẫu giảm còn <b class="warn-text">'+(t.length+c.length)+'</b> người vì loại bỏ những người không tìm được cặp tương đương. '+
          '<span style="color:var(--ink-soft);">Nhớ: chỉ cân bằng được đặc điểm đã đo — nhiễu không đo được vẫn có thể còn.</span>';
      } else {
        $('.js-narrative').innerHTML =
          'Dữ liệu thô: nhóm điều trị trẻ hơn nhóm chứng, chênh tuổi trung bình <b class="warn-text">'+diff.toFixed(1)+' năm</b>. '+
          'So sánh kết cục lúc này sẽ <b class="warn-text">bị nhiễu bởi tuổi</b> — nếu tuổi cũng ảnh hưởng kết cục, ta không biết khác biệt là do can thiệp hay do tuổi. Hãy bật ghép cặp để cân bằng.';
      }
    }

    $('.js-toggle-match').addEventListener('click', ()=>{ matched=!matched; render(); });
    $('.js-reset').addEventListener('click', ()=>{ matched=false; render(); });
    render();
  }
});
