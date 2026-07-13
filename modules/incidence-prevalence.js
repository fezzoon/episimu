/* Module: Tỷ lệ mới mắc vs hiện mắc (mô hình bể chứa) — nhóm: measurement, status: ready */

EPI_MODULES.push({
  id: 'incidence-prevalence',
  group: 'measurement',
  title: 'Tỷ lệ mới mắc vs hiện mắc',
  summary: 'Vì sao prevalence phụ thuộc cả vào tốc độ mắc mới lẫn thời gian mắc bệnh — mô hình bể chứa.',
  intro: {
    plain: 'Có hai cách đếm bệnh trong một cộng đồng. "Tỷ lệ mới mắc" đếm số người MỚI bị bệnh trong một khoảng thời gian (như đếm số người mới nhiễm cúm trong tháng này). "Tỷ lệ hiện mắc" đếm số người ĐANG mắc bệnh tại một thời điểm (như chụp một tấm ảnh xem lúc này có bao nhiêu người đang bệnh).',
    why: 'Hai con số này dễ bị nhầm lẫn nhưng nói lên những điều khác nhau. Một bệnh có thể có ít ca mới mỗi năm nhưng lại rất nhiều người đang mắc — chỉ vì người bệnh sống chung với nó rất lâu. Nhầm lẫn hai chỉ số này dẫn đến hiểu sai gánh nặng bệnh tật và phân bổ nguồn lực y tế sai.',
    example: 'Cảm cúm có rất nhiều ca mới mỗi năm, nhưng vì mỗi người chỉ bệnh vài ngày nên tại một thời điểm bất kỳ chỉ có ít người đang bệnh. Ngược lại, đái tháo đường có ít ca mới hơn, nhưng vì người bệnh mang nó suốt đời nên số người "đang mắc" tại mọi thời điểm là rất lớn.',
    howto: 'Hãy tưởng tượng cộng đồng như một bồn nước: người mắc mới chảy vào, người khỏi hoặc qua đời chảy ra. Kéo hai thanh trượt để thay đổi tốc độ chảy vào (ca mới) và thời gian ở lại (thời gian mắc bệnh), rồi xem mực nước — chính là tỷ lệ hiện mắc — thay đổi ra sao.',
  },
  status: 'ready',
  render(root){
    root.innerHTML = `
      <div class="module-hero">
        <h2>Vì sao hai bệnh có cùng số ca mắc mới mỗi năm lại có thể phổ biến rất khác nhau?</h2>
        <p>Hãy hình dung quần thể là một <strong>bể chứa</strong>: người mắc mới chảy <em>vào</em>, người khỏi hoặc tử vong chảy <em>ra</em>. Mực nước trong bể chính là <strong>tỷ lệ hiện mắc (prevalence)</strong>. Kéo các thanh trượt để thấy prevalence phụ thuộc cả tốc độ vào lẫn thời gian ở lại.</p>
      </div>

      <div class="panel">
        <div class="presets">
          <span class="presets-label">Tình huống mẫu:</span>
          <button class="btn js-preset" data-preset="acute">Bệnh cấp tính (cúm)</button>
          <button class="btn js-preset" data-preset="chronic">Bệnh mạn tính (đái tháo đường)</button>
          <button class="btn js-preset" data-preset="fatal">Bệnh tiến triển nhanh</button>
          <button class="btn js-preset" data-preset="default">Đặt lại</button>
        </div>
        <div class="fields-row">
          <div class="field">
            <label>Tỷ lệ mới mắc <span class="hint">(Incidence, ca/1000 người-năm)</span></label>
            <input type="range" class="js-inc" min="1" max="200" value="50">
            <span class="value js-incOut">50</span>
          </div>
          <div class="field">
            <label>Thời gian mắc bệnh trung bình <span class="hint">(D̄, năm)</span></label>
            <input type="range" class="js-dur" min="0.1" max="30" step="0.1" value="5">
            <span class="value js-durOut">5,0 năm</span>
          </div>
        </div>
      </div>

      <div class="grid-two">
        <div class="panel">
          <p class="panel-eyebrow">Bể chứa quần thể</p>
          <svg class="chart js-tank" viewBox="0 0 320 240" role="img" aria-label="Mô hình bể chứa incidence-prevalence"></svg>
          <p style="font-size:12.5px;color:var(--ink-soft);margin:10px 0 0;">
            Dòng vào = tỷ lệ mới mắc. Dòng ra = tốc độ khỏi/tử vong (tỉ lệ nghịch với thời gian mắc bệnh).
            Ở <strong>trạng thái cân bằng</strong>, mực nước ổn định khi dòng vào bằng dòng ra.
          </p>
        </div>

        <div class="panel">
          <p class="panel-eyebrow">Ở trạng thái cân bằng</p>
          <div class="stat-cards">
            <div class="stat-card">
              <span class="stat-label">PREVALENCE</span>
              <span class="stat-value c-tp js-prevValue">20.0%</span>
              <span class="stat-desc">tỷ lệ hiện mắc trong quần thể</span>
            </div>
            <div class="stat-card">
              <span class="stat-label">ODDS (P/(1−P))</span>
              <span class="stat-value js-oddsValue">0.25</span>
              <span class="stat-desc">= Incidence × Thời gian mắc bệnh</span>
            </div>
          </div>
          <div class="risk-bars">
            <div class="risk-bar-row">
              <span class="label">Mực nước (prevalence)</span>
              <div class="risk-bar-track"><div class="risk-bar-fill js-prevBar" style="background:var(--teal);"></div></div>
              <span class="risk-bar-value js-prevBarVal">20%</span>
            </div>
          </div>
          <details class="formula-box">
            <summary>Xem công thức</summary>
            <pre>Quan hệ chính xác ở trạng thái cân bằng:
    P / (1 − P) = I × D̄

Khi bệnh hiếm (P nhỏ), xấp xỉ quen thuộc:
    P ≈ I × D̄

I  = tỷ lệ mới mắc (trên mỗi người-năm)
D̄ = thời gian mắc bệnh trung bình (năm)
P  = tỷ lệ hiện mắc</pre>
          </details>
        </div>
      </div>

      <div class="panel panel-narrative">
        <p class="narrative js-narrative" aria-live="polite"></p>
      </div>

      <div class="panel">
        <p class="panel-eyebrow">Prevalence thay đổi theo thời gian mắc bệnh (giữ nguyên incidence)</p>
        <svg class="chart js-curve" viewBox="0 0 600 240" role="img" aria-label="Đường prevalence theo thời gian mắc bệnh"></svg>
        <div class="chart-legend"><span><i class="line line-teal"></i>Prevalence</span></div>
      </div>
    `;

    const $  = sel => root.querySelector(sel);
    const $$ = sel => root.querySelectorAll(sel);

    // I nhập theo ca/1000 người-năm → đổi ra trên mỗi người-năm
    function prevalenceFrom(incPer1000, durYears){
      const I = incPer1000/1000;
      const odds = I * durYears;          // P/(1-P) = I*D
      const P = odds/(1+odds);            // suy ra P (luôn nằm trong [0,1))
      return { P, odds };
    }

    function drawTank(P){
      const W=320,H=240;
      const tankX=90, tankY=30, tankW=140, tankH=170;
      const waterH = tankH * P;
      const waterY = tankY + tankH - waterH;
      $('.js-tank').innerHTML =
        // ống vào
        '<line x1="40" y1="30" x2="40" y2="'+ (tankY+8) +'" stroke="#0E8A82" stroke-width="8" stroke-linecap="round"/>'+
        '<polygon points="30,'+(tankY+2)+' 50,'+(tankY+2)+' 40,'+(tankY+18)+'" fill="#0E8A82"/>'+
        '<text x="40" y="22" font-size="10" fill="#0B6D67" text-anchor="middle">vào</text>'+
        // thành bể
        '<rect x="'+tankX+'" y="'+tankY+'" width="'+tankW+'" height="'+tankH+'" fill="none" stroke="#3E5C76" stroke-width="2.5" rx="4"/>'+
        // nước
        '<rect x="'+(tankX+2)+'" y="'+waterY+'" width="'+(tankW-4)+'" height="'+waterH+'" fill="#0E8A82" opacity="0.75" rx="2"/>'+
        '<text x="'+(tankX+tankW/2)+'" y="'+(waterY>tankY+20?waterY-6:tankY+16)+'" font-size="11" fill="#0B6D67" text-anchor="middle" font-weight="600">'+(P*100).toFixed(1)+'%</text>'+
        // ống ra
        '<line x1="'+(tankX+tankW)+'" y1="'+(tankY+tankH-12)+'" x2="'+(tankX+tankW+40)+'" y2="'+(tankY+tankH-12)+'" stroke="#BD4257" stroke-width="8" stroke-linecap="round"/>'+
        '<polygon points="'+(tankX+tankW+38)+','+(tankY+tankH-22)+' '+(tankX+tankW+38)+','+(tankY+tankH-2)+' '+(tankX+tankW+54)+','+(tankY+tankH-12)+'" fill="#BD4257"/>'+
        '<text x="'+(tankX+tankW+34)+'" y="'+(tankY+tankH+16)+'" font-size="10" fill="#BD4257" text-anchor="middle">ra</text>';
    }

    function drawCurve(incPer1000, curDur){
      const W=600,H=240, mL=44,mR=16,mT=16,mB=34;
      const pw=W-mL-mR, ph=H-mT-mB;
      const maxDur=30;
      const x = d => mL + (d/maxDur)*pw;
      const y = v => mT + (1-v)*ph;
      let pts='';
      for(let d=0; d<=maxDur; d+=0.5){
        pts += x(d)+','+y(prevalenceFrom(incPer1000,d).P)+' ';
      }
      const xg=[0,10,20,30].map(d=>
        '<line x1="'+x(d)+'" y1="'+mT+'" x2="'+x(d)+'" y2="'+(H-mB)+'" stroke="#E4EAEA"/>'+
        '<text x="'+x(d)+'" y="'+(H-mB+16)+'" font-size="9.5" fill="#51666B" text-anchor="middle">'+d+' năm</text>'
      ).join('');
      const yg=[0,0.25,0.5,0.75,1].map(v=>
        '<line x1="'+mL+'" y1="'+y(v)+'" x2="'+(W-mR)+'" y2="'+y(v)+'" stroke="#E4EAEA"/>'+
        '<text x="'+(mL-6)+'" y="'+(y(v)+3)+'" font-size="9.5" fill="#51666B" text-anchor="end">'+(v*100)+'%</text>'
      ).join('');
      const cx=x(curDur), cy=y(prevalenceFrom(incPer1000,curDur).P);
      $('.js-curve').innerHTML = yg+xg+
        '<line x1="'+cx+'" y1="'+mT+'" x2="'+cx+'" y2="'+(H-mB)+'" stroke="#152426" stroke-width="1" stroke-dasharray="4 3" opacity="0.5"/>'+
        '<polyline points="'+pts+'" fill="none" stroke="#0E8A82" stroke-width="2.5"/>'+
        '<circle cx="'+cx+'" cy="'+cy+'" r="4.5" fill="#0E8A82" stroke="#fff" stroke-width="1.5"/>';
    }

    function render(){
      const inc = parseFloat($('.js-inc').value);
      const dur = parseFloat($('.js-dur').value);
      $('.js-incOut').textContent = inc;
      $('.js-durOut').textContent = dur.toFixed(1).replace('.',',') + ' năm';

      const { P, odds } = prevalenceFrom(inc, dur);
      $('.js-prevValue').textContent = (P*100).toFixed(1)+'%';
      $('.js-oddsValue').textContent = odds.toFixed(2);
      $('.js-prevBar').style.width = Math.min(100, P*100)+'%';
      $('.js-prevBarVal').textContent = Math.round(P*100)+'%';

      drawTank(P);
      drawCurve(inc, dur);

      const durTxt = dur.toFixed(1).replace('.',',');
      $('.js-narrative').innerHTML =
        'Với tỷ lệ mới mắc <b class="highlight-text">'+inc+' ca/1000 người-năm</b> và thời gian mắc bệnh trung bình '+
        '<b class="highlight-text">'+durTxt+' năm</b>, ở trạng thái cân bằng có khoảng '+
        '<b class="highlight-text">'+(P*100).toFixed(1)+'%</b> dân số đang mắc bệnh tại một thời điểm. '+
        'Giữ nguyên số ca mắc mới nhưng kéo dài thời gian mắc bệnh (nhờ điều trị giúp sống lâu hơn nhưng không khỏi) '+
        'sẽ <b class="warn-text">làm tăng</b> prevalence — đó là lý do một bệnh mạn tính có thể rất phổ biến dù mỗi năm chỉ thêm ít ca mới.';
    }

    const presets = {
      acute:   {inc:150, dur:0.1},   // nhiều ca mới, mắc rất ngắn → prevalence thấp
      chronic: {inc:30,  dur:20},    // ít ca mới, mắc rất dài → prevalence cao
      fatal:   {inc:80,  dur:0.5},   // tiến triển nhanh, thời gian mắc ngắn
      default: {inc:50,  dur:5},
    };
    $$('.js-preset').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const p = presets[btn.dataset.preset];
        $('.js-inc').value=p.inc; $('.js-dur').value=p.dur;
        render();
      });
    });
    [$('.js-inc'), $('.js-dur')].forEach(s => s.addEventListener('input', render));
    render();
  }
});
