/* Module: Hồi quy gián đoạn (RDD) — nhóm: causal, status: ready */

EPI_MODULES.push({
  id: 'regression-discontinuity',
  group: 'causal',
  title: 'Hồi quy gián đoạn (RDD): tận dụng một ngưỡng',
  summary: 'Khi một can thiệp được quyết định bởi một ngưỡng cắt, ta có thể đo tác động của nó tại ngưỡng.',
  status: 'ready',
  intro: {
    plain: 'Nhiều can thiệp được quyết định bằng một "ngưỡng cắt": ai có điểm dưới ngưỡng thì được nhận, trên ngưỡng thì không (hoặc ngược lại). Ví dụ: học bổng cho ai thi dưới một mức thu nhập, hay thuốc cho ai có chỉ số vượt một ngưỡng. Hồi quy gián đoạn (RDD) tận dụng chính cái ngưỡng này để đo tác động của can thiệp.',
    why: 'Ý tưởng cốt lõi rất thông minh: những người NGAY SÁT hai bên ngưỡng gần như giống hệt nhau — chỉ khác nhau ở việc tình cờ rơi bên nào của vạch. Nên nếu thấy kết cục "nhảy bậc" đột ngột ngay tại ngưỡng, cú nhảy đó chính là tác động của can thiệp, chứ không phải do khác biệt sẵn có giữa hai nhóm. Đây là một trong những thiết kế đáng tin cậy nhất khi không thể làm thử nghiệm ngẫu nhiên.',
    example: 'Một chương trình hỗ trợ dinh dưỡng chỉ cấp cho trẻ có cân nặng dưới ngưỡng nhất định. Trẻ nặng 9,9kg được nhận, trẻ 10,1kg thì không — nhưng hai trẻ này gần như không khác gì nhau. Nếu về sau nhóm "vừa đủ điều kiện" có sức khỏe tốt hơn hẳn nhóm "vừa trượt", cú nhảy đó cho thấy chương trình có tác dụng.',
    howto: 'Mỗi điểm là một người, xếp theo "biến chạy" (giá trị quyết định họ ở bên nào ngưỡng). Kéo thanh để thay đổi độ lớn tác động và quan sát cú "nhảy bậc" tại ngưỡng. Thử đặt tác động về 0 để thấy khi không có tác động, đường liền mạch không gãy.',
  },
  render(root){
    root.innerHTML = `
      <div class="module-hero">
        <h2>Hai người ngay sát hai bên một lằn ranh gần như giống hệt nhau — hãy tận dụng điều đó</h2>
        <p>Khi can thiệp được quyết định bởi một ngưỡng cắt, những người ngay sát ngưỡng gần như không khác gì nhau, chỉ khác ở việc tình cờ rơi bên nào. Một "cú nhảy" của kết cục tại đúng ngưỡng chính là tác động nhân quả.</p>
      </div>

      <div class="panel">
        <div class="fields-row">
          <div class="field">
            <label>Độ lớn tác động tại ngưỡng <span class="hint">(cú nhảy)</span></label>
            <input type="range" class="js-effect" min="0" max="30" value="15">
            <span class="value js-effectOut">15</span>
          </div>
          <div class="field">
            <label>Độ nhiễu của dữ liệu <span class="hint">(độ phân tán)</span></label>
            <input type="range" class="js-noise" min="0" max="15" value="6">
            <span class="value js-noiseOut">6</span>
          </div>
        </div>
        <div class="presets">
          <button class="btn js-preset" data-e="0">Không có tác động</button>
          <button class="btn js-preset" data-e="15">Tác động vừa</button>
          <button class="btn js-preset" data-e="28">Tác động lớn</button>
        </div>
      </div>

      <div class="panel">
        <p class="panel-eyebrow">Kết cục theo biến chạy (ngưỡng ở giữa)</p>
        <svg class="chart js-plot" viewBox="0 0 640 320" role="img" aria-label="Biểu đồ hồi quy gián đoạn"></svg>
        <div class="chart-legend">
          <span><i class="line line-steel"></i>không đủ điều kiện (dưới ngưỡng)</span>
          <span><i class="line" style="background:var(--teal);"></i>được can thiệp (trên ngưỡng)</span>
        </div>
      </div>

      <div class="grid-two">
        <div class="panel">
          <p class="panel-eyebrow">Ước lượng tại ngưỡng</p>
          <div class="stat-card">
            <span class="stat-label">TÁC ĐỘNG (CÚ NHẢY TẠI NGƯỠNG)</span>
            <span class="stat-value c-tp js-jump">—</span>
            <span class="stat-desc">chênh lệch kết cục ngay hai bên vạch cắt</span>
          </div>
        </div>
        <div class="panel">
          <p class="panel-eyebrow">Lưu ý quan trọng</p>
          <p class="narrative" style="font-size:13.5px;margin:0;color:var(--ink-soft);">RDD chỉ ước lượng tác động cho những người <b>ngay tại ngưỡng</b> — không nhất thiết đúng cho người ở xa ngưỡng. Kết quả cũng dựa vào giả định: không có yếu tố nào khác thay đổi đột ngột đúng tại ngưỡng đó.</p>
        </div>
      </div>

      <div class="panel panel-narrative">
        <p class="narrative js-narrative" aria-live="polite"></p>
      </div>
    `;

    const $ = sel => root.querySelector(sel);
    const $$ = sel => root.querySelectorAll(sel);

    const CUT = 50; // ngưỡng trên thang biến chạy 0-100
    // dữ liệu điểm cố định (biến chạy), nhiễu sinh 1 lần để ổn định
    const xs = [];
    for(let i=0;i<60;i++){ xs.push(5 + i*1.5); }
    const noiseSeed = xs.map(()=> (Math.random()-0.5)*2); // -1..1 cố định

    function outcomeAt(x, effect, noiseScale, idx){
      // xu hướng nền tuyến tính + cú nhảy nếu x >= CUT + nhiễu
      const base = 30 + 0.35*x;
      const jump = x >= CUT ? effect : 0;
      const noise = noiseSeed[idx]*noiseScale;
      return base + jump + noise;
    }

    function drawPlot(effect, noiseScale){
      const W=640,H=320, mL=44,mR=16,mT=16,mB=40;
      const pw=W-mL-mR, ph=H-mT-mB;
      const yMin=20, yMax=110;
      const x = v => mL + (v/100)*pw;
      const y = v => mT + (1-(v-yMin)/(yMax-yMin))*ph;

      let dots='';
      xs.forEach((xv,i)=>{
        const yv = outcomeAt(xv, effect, noiseScale, i);
        const col = xv>=CUT ? '#0E8A82' : '#3E5C76';
        dots += '<circle cx="'+x(xv)+'" cy="'+y(yv)+'" r="3.5" fill="'+col+'" opacity="0.8"/>';
      });
      // đường hồi quy 2 phía (không nhiễu)
      const yLeftAtCut = 30 + 0.35*CUT;
      const yRightAtCut = 30 + 0.35*CUT + effect;
      const leftLine = '<line x1="'+x(5)+'" y1="'+y(30+0.35*5)+'" x2="'+x(CUT)+'" y2="'+y(yLeftAtCut)+'" stroke="#3E5C76" stroke-width="2.5"/>';
      const rightLine = '<line x1="'+x(CUT)+'" y1="'+y(yRightAtCut)+'" x2="'+x(95)+'" y2="'+y(30+0.35*95+effect)+'" stroke="#0E8A82" stroke-width="2.5"/>';
      // đường ngưỡng
      const cutLine = '<line x1="'+x(CUT)+'" y1="'+mT+'" x2="'+x(CUT)+'" y2="'+(H-mB)+'" stroke="#152426" stroke-width="1.5" stroke-dasharray="4 3"/>';
      // cú nhảy (mũi tên dọc tại ngưỡng)
      let jumpMark='';
      if(effect>0){
        jumpMark = '<line x1="'+x(CUT)+'" y1="'+y(yLeftAtCut)+'" x2="'+x(CUT)+'" y2="'+y(yRightAtCut)+'" stroke="#BD4257" stroke-width="2" stroke-dasharray="2 2"/>'+
                   '<text x="'+(x(CUT)+8)+'" y="'+((y(yLeftAtCut)+y(yRightAtCut))/2)+'" font-size="11" fill="#BD4257" font-weight="600">tác động</text>';
      }
      const xg=[0,25,50,75,100].map(v=>
        '<text x="'+x(v)+'" y="'+(H-mB+16)+'" font-size="9.5" fill="#51666B" text-anchor="middle">'+v+'</text>'
      ).join('');
      $('.js-plot').innerHTML = cutLine + dots + leftLine + rightLine + jumpMark + xg +
        '<text x="'+x(CUT)+'" y="'+(mT+10)+'" font-size="10" fill="#152426" text-anchor="middle">ngưỡng cắt</text>'+
        '<text x="'+(mL+pw/2)+'" y="'+(H-4)+'" font-size="10" fill="#51666B" text-anchor="middle">Biến chạy (giá trị quyết định ai được can thiệp)</text>';
    }

    function render(){
      const effect = parseInt($('.js-effect').value,10);
      const noise = parseInt($('.js-noise').value,10);
      $('.js-effectOut').textContent = effect;
      $('.js-noiseOut').textContent = noise;
      drawPlot(effect, noise);
      $('.js-jump').textContent = effect>0 ? '+'+effect : '0 (không nhảy)';

      let msg;
      if(effect===0){
        msg = 'Không có tác động: đường hồi quy hai bên <b class="highlight-text">nối liền mạch</b>, không gãy tại ngưỡng. Đây là điều ta kỳ vọng khi can thiệp không có tác dụng — kết cục chỉ đi theo xu hướng nền.';
      } else {
        msg = 'Kết cục <b class="highlight-text">nhảy bậc +'+effect+'</b> ngay tại ngưỡng. Vì người ngay hai bên vạch gần như giống nhau, cú nhảy đột ngột này khó giải thích bằng gì khác ngoài chính can thiệp — đó là ước lượng tác động nhân quả tại ngưỡng.';
      }
      if(noise >= 12){
        msg += ' <span style="color:var(--ink-soft);">Lưu ý: nhiễu lớn khiến cú nhảy khó nhận ra bằng mắt — thực tế cần đủ dữ liệu quanh ngưỡng để ước lượng đáng tin.</span>';
      }
      $('.js-narrative').innerHTML = msg;
    }

    $$('.js-preset').forEach(btn=>{
      btn.addEventListener('click', ()=>{ $('.js-effect').value = btn.dataset.e; render(); });
    });
    [$('.js-effect'), $('.js-noise')].forEach(s => s.addEventListener('input', render));
    render();
  }
});
