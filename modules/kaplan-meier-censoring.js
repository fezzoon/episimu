/* Module: Kaplan-Meier & censoring — nhóm: survival, status: ready */

EPI_MODULES.push({
  id: 'kaplan-meier-censoring',
  group: 'survival',
  title: 'Kaplan-Meier & censoring',
  summary: 'Đường cong sống còn dạng bậc thang được dựng từng bước, và vai trò của dữ liệu bị kiểm duyệt.',
  intro: {
    plain: 'Khi theo dõi bệnh nhân theo thời gian (ví dụ sau khi bắt đầu điều trị ung thư), ta muốn biết xác suất họ còn sống sau 1 năm, 2 năm... "Đường cong Kaplan-Meier" vẽ xác suất sống sót giảm dần theo thời gian, dưới dạng các bậc thang đi xuống mỗi khi có một ca tử vong.',
    why: 'Khó khăn thực tế: đến lúc kết thúc nghiên cứu, nhiều người vẫn còn sống, hoặc chuyển đi mất liên lạc — ta không biết số phận cuối cùng của họ. Những người này gọi là bị "kiểm duyệt" (censored). Bỏ họ đi hay coi họ như đã tử vong đều làm sai lệch kết quả. Kaplan-Meier là cách xử lý đúng: tận dụng được thông tin "họ đã sống ít nhất đến thời điểm này".',
    example: 'Theo dõi 10 bệnh nhân trong 14 tháng. Một số qua đời (biến cố), một số vẫn sống khi nghiên cứu kết thúc, một số dọn đi nơi khác. "Mất liên lạc" không có nghĩa là "đã tử vong" — người này có thể vẫn khỏe. Kaplan-Meier tính đến điều đó thay vì đoán bừa.',
    howto: 'Xem đường cong bậc thang được dựng từ dữ liệu 10 bệnh nhân. Thử ba cách xử lý ca bị kiểm duyệt (đúng bản chất / coi như đã tử vong / loại bỏ) và quan sát đường cong lệch đi ra sao — minh họa vì sao xử lý sai sẽ cho kết luận sai về khả năng sống sót.',
  },
  status: 'ready',
  render(root){
    // Dữ liệu mẫu: 10 bệnh nhân. time = thời điểm (tháng), event = 1 (biến cố), 0 (censored)
    // Cố định để sinh viên đối chiếu tính tay; có thể bật/tắt từng ca censored.
    const baseData = [
      { id: 1,  time: 2,  event: 1 },
      { id: 2,  time: 3,  event: 1 },
      { id: 3,  time: 4,  event: 0 },  // censored
      { id: 4,  time: 6,  event: 1 },
      { id: 5,  time: 7,  event: 1 },
      { id: 6,  time: 8,  event: 0 },  // censored
      { id: 7,  time: 10, event: 1 },
      { id: 8,  time: 11, event: 1 },
      { id: 9,  time: 13, event: 0 },  // censored
      { id: 10, time: 14, event: 1 },
    ];

    root.innerHTML = `
      <div class="module-hero">
        <h2>Vì sao đường sống còn lại là bậc thang — và vì sao "mất theo dõi" không phải là "còn sống"?</h2>
        <p>Đường cong Kaplan-Meier ước tính xác suất sống sót theo thời gian ngay cả khi một số người <strong>chưa xảy ra biến cố</strong> tại thời điểm kết thúc theo dõi (bị <strong>kiểm duyệt / censored</strong>). Mỗi bậc rơi xuống ứng với một thời điểm có biến cố; ca bị kiểm duyệt không làm rơi bậc, nhưng làm giảm số người còn trong nguy cơ.</p>
      </div>

      <div class="panel">
        <div class="presets">
          <span class="presets-label">Thử nghiệm:</span>
          <button class="btn js-toggle-censor" data-mode="as-censored">Coi ca kiểm duyệt đúng bản chất</button>
          <button class="btn js-toggle-censor" data-mode="as-event">Giả sử chúng là biến cố</button>
          <button class="btn js-toggle-censor" data-mode="drop">Loại bỏ chúng khỏi phân tích</button>
        </div>
        <p style="font-size:12.5px;color:var(--ink-soft);margin:0;">Ba cách xử lý ca kiểm duyệt cho ra ba đường cong khác nhau — minh họa vì sao xử lý kiểm duyệt sai sẽ làm chệch ước lượng sống còn.</p>
      </div>

      <div class="grid-two">
        <div class="panel">
          <p class="panel-eyebrow">Đường cong Kaplan-Meier</p>
          <svg class="chart js-km" viewBox="0 0 600 300" role="img" aria-label="Đường cong Kaplan-Meier"></svg>
          <div class="chart-legend">
            <span><i class="line line-teal"></i>S(t) ước lượng</span>
            <span style="display:inline-flex;align-items:center;gap:5px;"><span style="display:inline-block;width:9px;height:9px;border:1.5px solid var(--steel);border-radius:50%;"></span>ca kiểm duyệt</span>
          </div>
        </div>

        <div class="panel">
          <p class="panel-eyebrow">Bảng sống còn (life table)</p>
          <div style="overflow-x:auto;">
            <table class="data-table js-lifetable" style="font-size:12.5px;">
              <thead><tr><th>t</th><th>Nguy cơ (n)</th><th>Biến cố (d)</th><th>Kiểm duyệt (c)</th><th>S(t)</th></tr></thead>
              <tbody class="js-ltbody"></tbody>
            </table>
          </div>
          <div class="stat-cards" style="margin-top:14px;">
            <div class="stat-card">
              <span class="stat-label">Sống sót trung vị</span>
              <span class="stat-value c-tp js-median">—</span>
              <span class="stat-desc">thời điểm S(t) lần đầu ≤ 0,5</span>
            </div>
          </div>
        </div>
      </div>

      <div class="panel panel-narrative">
        <p class="narrative js-narrative" aria-live="polite"></p>
      </div>

      <div class="panel">
        <p class="panel-eyebrow">10 bệnh nhân theo thời gian theo dõi</p>
        <svg class="chart js-swimlane" viewBox="0 0 600 240" role="img" aria-label="Thời gian theo dõi từng bệnh nhân"></svg>
        <div class="chart-legend">
          <span><i class="line line-teal"></i>đang theo dõi</span>
          <span style="color:var(--rose);">● biến cố</span>
          <span style="color:var(--steel);">○ kiểm duyệt</span>
        </div>
      </div>
    `;

    const $ = sel => root.querySelector(sel);
    const $$ = sel => root.querySelectorAll(sel);

    /* Tính Kaplan-Meier từ danh sách {time, event}.
       Trả về các bước [{t, n, d, c, S}] tại mỗi thời điểm có biến cố hoặc kiểm duyệt.
       Công thức: S(t) = tích của (1 - d_i / n_i) qua các thời điểm có biến cố. */
    function computeKM(data){
      const times = [...new Set(data.map(p => p.time))].sort((a,b)=>a-b);
      let S = 1;
      let remaining = data.length;
      const steps = [];
      times.forEach(t => {
        const atThis = data.filter(p => p.time === t);
        const d = atThis.filter(p => p.event === 1).length;   // biến cố tại t
        const c = atThis.filter(p => p.event === 0).length;   // kiểm duyệt tại t
        const n = remaining;                                   // còn trong nguy cơ ngay trước t
        if(d > 0){ S = S * (1 - d / n); }                      // chỉ biến cố mới làm rơi bậc
        steps.push({ t, n, d, c, S });
        remaining -= (d + c);                                  // rời khỏi nguy cơ sau t
      });
      return steps;
    }

    // Chuẩn bị dữ liệu theo chế độ xử lý ca kiểm duyệt
    function dataForMode(mode){
      if(mode === 'as-event')  return baseData.map(p => ({...p, event: 1}));
      if(mode === 'drop')      return baseData.filter(p => p.event === 1);
      return baseData.map(p => ({...p})); // as-censored (đúng bản chất)
    }

    function medianSurvival(steps){
      for(const s of steps){ if(s.S <= 0.5) return s.t; }
      return null; // chưa đạt trung vị trong thời gian theo dõi
    }

    function drawKM(steps){
      const W=600,H=300, mL=48,mR=20,mT=16,mB=40;
      const pw=W-mL-mR, ph=H-mT-mB;
      const maxT = 15;
      const x = t => mL + (t/maxT)*pw;
      const y = s => mT + (1-s)*ph;

      // đường bậc thang bắt đầu từ (0, 1)
      let path = 'M '+x(0)+' '+y(1);
      let prevS = 1;
      steps.forEach(step => {
        path += ' L '+x(step.t)+' '+y(prevS);   // ngang tới t
        path += ' L '+x(step.t)+' '+y(step.S);  // rơi xuống S mới
        prevS = step.S;
      });
      path += ' L '+x(maxT)+' '+y(prevS);        // kéo ngang tới hết

      // đánh dấu ca kiểm duyệt (ticks) ở thời điểm censored, trên đường ngang hiện tại
      let censorMarks = '';
      let sTrack = 1;
      steps.forEach(step => {
        if(step.d>0) sTrack = step.S;
        if(step.c>0){
          censorMarks += '<circle cx="'+x(step.t)+'" cy="'+y(sTrack)+'" r="4" fill="#fff" stroke="#3E5C76" stroke-width="1.6"/>';
        }
      });

      const xg=[0,5,10,15].map(t=>
        '<line x1="'+x(t)+'" y1="'+mT+'" x2="'+x(t)+'" y2="'+(H-mB)+'" stroke="#E4EAEA"/>'+
        '<text x="'+x(t)+'" y="'+(H-mB+16)+'" font-size="10" fill="#51666B" text-anchor="middle">'+t+'</text>'
      ).join('');
      const yg=[0,0.25,0.5,0.75,1].map(v=>
        '<line x1="'+mL+'" y1="'+y(v)+'" x2="'+(W-mR)+'" y2="'+y(v)+'" stroke="#E4EAEA"/>'+
        '<text x="'+(mL-6)+'" y="'+(y(v)+3)+'" font-size="10" fill="#51666B" text-anchor="end">'+v.toFixed(2)+'</text>'
      ).join('');

      $('.js-km').innerHTML = yg + xg +
        '<line x1="'+mL+'" y1="'+y(0.5)+'" x2="'+(W-mR)+'" y2="'+y(0.5)+'" stroke="#D97D3D" stroke-width="1" stroke-dasharray="3 3" opacity="0.7"/>'+
        '<path d="'+path+'" fill="none" stroke="#0E8A82" stroke-width="2.5"/>'+
        censorMarks +
        '<text x="'+(mL-38)+'" y="'+(mT+ph/2)+'" font-size="10" fill="#51666B" transform="rotate(-90 '+(mL-38)+' '+(mT+ph/2)+')" text-anchor="middle">S(t)</text>'+
        '<text x="'+(mL+pw/2)+'" y="'+(H-6)+'" font-size="10" fill="#51666B" text-anchor="middle">Thời gian (tháng)</text>';
    }

    function drawSwimlane(mode){
      const W=600,H=240, mL=40,mR=30,mT=14,mB=28;
      const pw=W-mL-mR, ph=H-mT-mB;
      const maxT=15;
      const x = t => mL + (t/maxT)*pw;
      const rows = baseData.length;
      const rowH = ph/rows;
      let svg = '';
      // trục thời gian
      [0,5,10,15].forEach(t=>{
        svg += '<line x1="'+x(t)+'" y1="'+mT+'" x2="'+x(t)+'" y2="'+(H-mB)+'" stroke="#EEF2F2"/>'+
               '<text x="'+x(t)+'" y="'+(H-mB+15)+'" font-size="9.5" fill="#51666B" text-anchor="middle">'+t+'</text>';
      });
      baseData.forEach((p,i)=>{
        const yy = mT + i*rowH + rowH/2;
        const treatedAsEvent = mode==='as-event' ? true : (mode==='drop' ? (p.event===1?true:null) : p.event===1);
        if(mode==='drop' && p.event===0){
          // ca bị loại: vẽ mờ
          svg += '<line x1="'+x(0)+'" y1="'+yy+'" x2="'+x(p.time)+'" y2="'+yy+'" stroke="#D7DEDE" stroke-width="2" stroke-dasharray="2 3"/>';
          return;
        }
        svg += '<line x1="'+x(0)+'" y1="'+yy+'" x2="'+x(p.time)+'" y2="'+yy+'" stroke="#0E8A82" stroke-width="2.2"/>';
        if(treatedAsEvent){
          svg += '<circle cx="'+x(p.time)+'" cy="'+yy+'" r="4.5" fill="#BD4257"/>';
        } else {
          svg += '<circle cx="'+x(p.time)+'" cy="'+yy+'" r="4.5" fill="#fff" stroke="#3E5C76" stroke-width="1.6"/>';
        }
      });
      $('.js-swimlane').innerHTML = svg;
    }

    function render(mode){
      const data = dataForMode(mode);
      const steps = computeKM(data);

      drawKM(steps);
      drawSwimlane(mode);

      // bảng life table
      $('.js-ltbody').innerHTML = steps.map(s =>
        '<tr><td class="num">'+s.t+'</td><td class="num">'+s.n+'</td>'+
        '<td class="num c-fp">'+s.d+'</td><td class="num c-tn">'+s.c+'</td>'+
        '<td class="num c-tp">'+s.S.toFixed(3)+'</td></tr>'
      ).join('');

      const med = medianSurvival(steps);
      $('.js-median').textContent = med!==null ? med+' tháng' : 'chưa đạt';

      const finalS = steps.length ? steps[steps.length-1].S : 1;
      let msg;
      if(mode==='as-censored'){
        msg = 'Xử lý đúng: ca kiểm duyệt (○) <b class="highlight-text">không làm rơi bậc</b> nhưng làm giảm số người trong nguy cơ ở các bước sau. '+
              'Ước lượng sống sót cuối kỳ theo dõi là <b class="highlight-text">'+finalS.toFixed(3)+'</b>. '+
              'Đây là cách Kaplan-Meier tận dụng được thông tin một phần từ người chưa xảy ra biến cố.';
      } else if(mode==='as-event'){
        msg = 'Sai lệch điển hình: coi ca kiểm duyệt như đã xảy ra biến cố khiến đường cong <b class="warn-text">rơi quá nhanh</b> '+
              '(S cuối = '+finalS.toFixed(3)+'), <b class="warn-text">đánh giá thấp</b> khả năng sống sót thật. Mất theo dõi không đồng nghĩa với đã có biến cố.';
      } else {
        msg = 'Sai lệch điển hình: loại bỏ hẳn ca kiểm duyệt làm mất thông tin và thường <b class="warn-text">đánh giá lệch</b> ước lượng '+
              '(S cuối = '+finalS.toFixed(3)+'), đồng thời giảm cỡ mẫu hiệu dụng. Thông tin "sống ít nhất đến thời điểm t" đã bị vứt bỏ.';
      }
      $('.js-narrative').innerHTML = msg;
    }

    let currentMode = 'as-censored';
    $$('.js-toggle-censor').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        currentMode = btn.dataset.mode;
        render(currentMode);
      });
    });
    render(currentMode);
  }
});
