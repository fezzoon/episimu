/* Module: Sai số chọn mẫu & sai số thông tin — nhóm: bias, status: ready */

EPI_MODULES.push({
  id: 'selection-information-bias',
  group: 'bias',
  title: 'Sai số chọn mẫu & sai số thông tin',
  summary: 'Hai họ sai số hệ thống lớn: ai được vào nghiên cứu, và dữ liệu được đo/phân loại sai ra sao.',
  status: 'ready',
  intro: {
    plain: 'Ngoài nhiễu, có hai họ "sai số hệ thống" lớn làm lệch kết quả nghiên cứu. "Sai số chọn mẫu" xảy ra khi những người được chọn vào nghiên cứu không đại diện cho dân số ta muốn nói tới. "Sai số thông tin" xảy ra khi dữ liệu thu thập bị đo sai hoặc phân loại sai (ví dụ người bệnh nhớ về quá khứ khác người khỏe).',
    why: 'Khác với nhiễu (có thể điều chỉnh nếu đo được), hai loại sai số này thường KHÔNG sửa được sau khi đã thu thập dữ liệu — phải phòng ngừa từ khâu thiết kế. Hiểu chúng giúp bạn đánh giá một nghiên cứu có đáng tin không, và thiết kế nghiên cứu của mình để tránh mắc phải. Một điểm quan trọng: sai số phân loại có thể làm lệch kết quả theo hướng khó đoán.',
    example: 'Sai số chọn mẫu: khảo sát sức khỏe qua điện thoại bàn sẽ bỏ sót người trẻ (chỉ dùng di động) → mẫu già hơn dân số thật. Sai số thông tin (recall bias): hỏi bà mẹ có con dị tật xem thai kỳ đã tiếp xúc gì — họ nhớ kỹ và khai nhiều hơn bà mẹ có con khỏe, dù thực tế phơi nhiễm như nhau, tạo liên hệ giả.',
    howto: 'Chọn loại sai số để xem cơ chế của nó. Với sai số phân loại, kéo thanh tỷ lệ phân loại sai và quan sát ước lượng RR bị kéo lệch ra sao — đặc biệt chú ý phân loại sai "không phân biệt" thường kéo kết quả về phía không có tác động (RR=1).',
  },
  render(root){
    root.innerHTML = `
      <div class="module-hero">
        <h2>Không phải mọi sai lệch đều do nhiễu — ai được chọn và dữ liệu đo thế nào cũng quan trọng</h2>
        <p>Sai số chọn mẫu và sai số thông tin là hai họ sai số hệ thống thường không sửa được sau khi thu thập dữ liệu. Hiểu cơ chế của chúng giúp phòng ngừa ngay từ thiết kế nghiên cứu.</p>
      </div>

      <div class="panel">
        <div class="presets">
          <span class="presets-label">Loại sai số:</span>
          <button class="btn js-type" data-key="selection">Sai số chọn mẫu</button>
          <button class="btn js-type" data-key="information">Sai số phân loại</button>
        </div>
      </div>

      <div class="js-selection-view">
        <div class="grid-two">
          <div class="panel">
            <p class="panel-eyebrow">Cơ chế sai số chọn mẫu</p>
            <svg class="chart js-selDiagram" viewBox="0 0 400 240" role="img" aria-label="Sơ đồ sai số chọn mẫu"></svg>
          </div>
          <div class="panel">
            <p class="panel-eyebrow">Ví dụ thường gặp</p>
            <ul style="font-size:13.5px;line-height:1.7;color:var(--ink);padding-left:18px;margin:0;">
              <li><b>Sai số người tình nguyện:</b> người tự nguyện tham gia thường khỏe mạnh/quan tâm sức khỏe hơn.</li>
              <li><b>Sai số người sống sót:</b> chỉ nghiên cứu người còn sống bỏ sót người đã tử vong vì bệnh.</li>
              <li><b>Sai số mất theo dõi:</b> người bỏ cuộc giữa chừng có thể khác hệ thống với người ở lại.</li>
              <li><b>Berkson:</b> chọn mẫu từ bệnh viện tạo liên hệ giả (xem module collider).</li>
            </ul>
          </div>
        </div>
      </div>

      <div class="js-information-view" style="display:none;">
        <div class="panel">
          <div class="field">
            <label>Tỷ lệ phân loại SAI phơi nhiễm <span class="hint">(% bị ghi nhầm)</span></label>
            <input type="range" class="js-misclass" min="0" max="45" value="0">
            <span class="value js-misclassOut">0%</span>
          </div>
        </div>
        <div class="grid-two">
          <div class="panel">
            <p class="panel-eyebrow">RR thật vs RR quan sát được</p>
            <svg class="chart js-infoPlot" viewBox="0 0 400 240" role="img" aria-label="RR bị lệch do phân loại sai"></svg>
          </div>
          <div class="panel">
            <p class="panel-eyebrow">Kết quả</p>
            <div class="stat-cards" style="flex-direction:column;">
              <div class="stat-card">
                <span class="stat-label">RR THẬT</span>
                <span class="stat-value c-tp js-rrTrue">3.00</span>
                <span class="stat-desc">nếu phân loại hoàn hảo</span>
              </div>
              <div class="stat-card">
                <span class="stat-label">RR QUAN SÁT ĐƯỢC</span>
                <span class="stat-value js-rrObs" style="color:var(--amber);">3.00</span>
                <span class="stat-desc">sau khi có phân loại sai</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="panel panel-narrative">
        <p class="narrative js-narrative" aria-live="polite"></p>
      </div>
    `;

    const $ = sel => root.querySelector(sel);
    const $$ = sel => root.querySelectorAll(sel);

    function drawSelDiagram(){
      // dân số đích → (lọc thiên lệch) → mẫu nghiên cứu không đại diện
      $('.js-selDiagram').innerHTML =
        '<rect x="30" y="40" width="130" height="70" rx="8" fill="#EEF1F5" stroke="#3E5C76" stroke-width="2"/>'+
        '<text x="95" y="70" font-size="12" font-weight="600" fill="#152426" text-anchor="middle">Dân số đích</text>'+
        '<text x="95" y="90" font-size="10" fill="#51666B" text-anchor="middle">(muốn kết luận)</text>'+
        '<rect x="240" y="40" width="130" height="70" rx="8" fill="#FDECEC" stroke="#BD4257" stroke-width="2"/>'+
        '<text x="305" y="70" font-size="12" font-weight="600" fill="#152426" text-anchor="middle">Mẫu nghiên cứu</text>'+
        '<text x="305" y="90" font-size="10" fill="#51666B" text-anchor="middle">(không đại diện)</text>'+
        '<line x1="160" y1="75" x2="238" y2="75" stroke="#BD4257" stroke-width="2.4"/>'+
        '<polygon points="238,70 238,80 250,75" fill="#BD4257"/>'+
        '<text x="200" y="65" font-size="10" fill="#BD4257" text-anchor="middle">lọc</text>'+
        '<text x="200" y="128" font-size="11" fill="#51666B" text-anchor="middle">Quá trình chọn thiên lệch làm mẫu khác dân số đích</text>'+
        '<text x="200" y="146" font-size="11" fill="#51666B" text-anchor="middle">→ kết luận từ mẫu không áp dụng đúng cho dân số</text>';
    }

    function drawInfoPlot(rrTrue, rrObs){
      const W=400,H=240, mL=44,mR=16,mT=16,mB=36;
      const pw=W-mL-mR, ph=H-mT-mB;
      const maxRR=3.5;
      const y=v=>mT+(1-v/maxRR)*ph;
      const oneLine='<line x1="'+mL+'" y1="'+y(1)+'" x2="'+(W-mR)+'" y2="'+y(1)+'" stroke="#CBD5D5" stroke-dasharray="3 3"/>'+
        '<text x="'+(mL+4)+'" y="'+(y(1)-4)+'" font-size="9" fill="#51666B">RR=1 (không tác động)</text>';
      const items=[{label:'RR thật',rr:rrTrue,color:'#0E8A82'},{label:'RR quan sát',rr:rrObs,color:'#D97D3D'}];
      const bw=pw/2;
      let bars='';
      items.forEach((it,i)=>{
        const bx=mL+i*bw+bw*0.25, bwid=bw*0.5;
        const bh=(it.rr/maxRR)*ph;
        bars += '<rect x="'+bx+'" y="'+(mT+ph-bh)+'" width="'+bwid+'" height="'+bh+'" fill="'+it.color+'" opacity="0.85" rx="3"/>';
        bars += '<text x="'+(bx+bwid/2)+'" y="'+(mT+ph-bh-6)+'" font-size="12" font-weight="600" fill="'+it.color+'" text-anchor="middle">'+it.rr.toFixed(2)+'</text>';
        bars += '<text x="'+(bx+bwid/2)+'" y="'+(H-mB+16)+'" font-size="10" fill="#51666B" text-anchor="middle">'+it.label+'</text>';
      });
      $('.js-infoPlot').innerHTML = [ '<text x="'+(mL-6)+'" y="'+(y(0)+3)+'" font-size="9" fill="#51666B" text-anchor="end">0</text>',
        '<text x="'+(mL-6)+'" y="'+(y(maxRR)+3)+'" font-size="9" fill="#51666B" text-anchor="end">'+maxRR+'</text>',
        oneLine, bars].join('');
    }

    function renderInfo(){
      const m = parseInt($('.js-misclass').value,10)/100;
      $('.js-misclassOut').textContent = Math.round(m*100)+'%';
      const rrTrue = 3.0;
      // phân loại sai không phân biệt kéo RR về phía 1 (làm nhạt tác động)
      // mô hình đơn giản: rrObs = 1 + (rrTrue-1)*(1-2m), chặn không dưới 1
      let rrObs = 1 + (rrTrue-1)*(1-2*m);
      if(rrObs < 1) rrObs = 1;
      $('.js-rrTrue').textContent = rrTrue.toFixed(2);
      $('.js-rrObs').textContent = rrObs.toFixed(2);
      drawInfoPlot(rrTrue, rrObs);

      let msg;
      if(m===0){
        msg = 'Chưa có phân loại sai: RR quan sát = RR thật = <b class="highlight-text">3.00</b>. Khi dữ liệu được đo chính xác, ước lượng phản ánh đúng tác động.';
      } else {
        msg = 'Với <b class="warn-text">'+Math.round(m*100)+'%</b> phân loại sai (không phân biệt), RR quan sát tụt còn <b class="warn-text">'+rrObs.toFixed(2)+
              '</b>, bị kéo <b class="warn-text">về phía RR=1</b> — làm tác động thật bị che mờ (làm nhạt). Đây là đặc điểm quan trọng: phân loại sai không phân biệt thường khiến ta ĐÁNH GIÁ THẤP tác động thật, có thể bỏ lỡ một liên hệ có thật.';
      }
      $('.js-narrative').innerHTML = msg;
    }

    function render(){
      if(currentType==='selection'){
        $('.js-selection-view').style.display='';
        $('.js-information-view').style.display='none';
        drawSelDiagram();
        $('.js-narrative').innerHTML =
          'Sai số chọn mẫu phát sinh khi <b class="highlight-text">cách chọn người vào nghiên cứu</b> làm mẫu khác với dân số ta muốn kết luận. '+
          'Khác với nhiễu, nó thường không sửa được sau khi đã thu thập — phải phòng ngừa từ thiết kế (chọn mẫu đại diện, giảm mất theo dõi, tránh chọn từ nguồn thiên lệch).';
      } else {
        $('.js-selection-view').style.display='none';
        $('.js-information-view').style.display='';
        renderInfo();
      }
    }

    let currentType='selection';
    $$('.js-type').forEach(btn=>{
      btn.addEventListener('click', ()=>{ currentType=btn.dataset.key; render(); });
    });
    $('.js-misclass').addEventListener('input', renderInfo);
    render();
  }
});
