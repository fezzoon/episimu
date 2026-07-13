/* Module: Biến công cụ (Instrumental Variable) — nhóm: causal, status: ready */

EPI_MODULES.push({
  id: 'instrumental-variable',
  group: 'causal',
  title: 'Biến công cụ: lối vòng qua nhiễu không đo được',
  summary: 'Khi có nhiễu không đo được, một "biến công cụ" phù hợp vẫn cho phép ước lượng tác động nhân quả.',
  status: 'ready',
  intro: {
    plain: 'Đôi khi yếu tố gây nhiễu không thể đo hay điều chỉnh được (ví dụ "ý thức sức khỏe" của mỗi người). Khi đó ghép cặp hay điều chỉnh đều bó tay. "Biến công cụ" là một lối đi vòng thông minh: tìm một yếu tố bên ngoài tác động đến việc điều trị NHƯNG chỉ ảnh hưởng đến kết cục THÔNG QUA việc điều trị đó, không có đường nào khác.',
    why: 'Đây là công cụ mạnh nhưng khó dùng đúng, thường gặp trong kinh tế học sức khỏe và đánh giá chính sách. Hiểu nó giúp bạn nhận ra một loại thiết kế nghiên cứu tinh vi, và quan trọng hơn — biết đánh giá khi nào nó đáng tin, vì nó dựa trên các giả định mạnh và khó kiểm chứng.',
    example: 'Muốn biết việc điều trị tại bệnh viện chuyên khoa có cứu sống nhiều hơn không, nhưng bệnh nhân nặng hơn thường tự tìm đến đó (nhiễu). Dùng "khoảng cách từ nhà đến bệnh viện chuyên khoa" làm biến công cụ: khoảng cách ảnh hưởng việc bạn có đến đó không, nhưng bản thân khoảng cách không trực tiếp ảnh hưởng bạn sống hay chết — chỉ qua việc bạn được điều trị ở đâu.',
    howto: 'Sơ đồ cho thấy ba mũi tên tạo nên một biến công cụ hợp lệ, và một "đường cấm" mà nếu tồn tại sẽ làm biến công cụ mất hiệu lực. Bật/tắt các giả định để thấy khi nào ước lượng còn đáng tin và khi nào thì sụp đổ.',
  },
  render(root){
    root.innerHTML = `
      <div class="module-hero">
        <h2>Khi yếu tố gây nhiễu không đo được, làm sao vẫn ước lượng được tác động nhân quả?</h2>
        <p>Biến công cụ là một yếu tố bên ngoài, tác động đến việc điều trị nhưng chỉ ảnh hưởng kết cục <strong>gián tiếp qua điều trị</strong>. Nếu tìm được một biến như vậy, ta có thể "lách" qua nhiễu không đo được.</p>
      </div>

      <div class="panel">
        <p style="font-size:13px;color:var(--ink-soft);margin:0 0 12px;">Bật/tắt từng giả định để xem biến công cụ còn hợp lệ hay không:</p>
        <div style="display:flex;flex-direction:column;gap:10px;">
          <label style="display:flex;align-items:center;gap:8px;font-size:13.5px;cursor:pointer;">
            <input type="checkbox" class="js-relevance" checked style="width:16px;height:16px;accent-color:var(--teal);">
            <b>Tính liên quan:</b>&nbsp;biến công cụ Z thực sự ảnh hưởng đến việc điều trị
          </label>
          <label style="display:flex;align-items:center;gap:8px;font-size:13.5px;cursor:pointer;">
            <input type="checkbox" class="js-exclusion" checked style="width:16px;height:16px;accent-color:var(--teal);">
            <b>Loại trừ:</b>&nbsp;Z chỉ ảnh hưởng kết cục QUA điều trị, không có đường nào khác
          </label>
          <label style="display:flex;align-items:center;gap:8px;font-size:13.5px;cursor:pointer;">
            <input type="checkbox" class="js-independence" checked style="width:16px;height:16px;accent-color:var(--teal);">
            <b>Độc lập:</b>&nbsp;Z không bị ảnh hưởng bởi yếu tố nhiễu chung
          </label>
        </div>
      </div>

      <div class="grid-two">
        <div class="panel">
          <p class="panel-eyebrow">Sơ đồ nhân quả</p>
          <svg class="chart js-dag" viewBox="0 0 440 300" role="img" aria-label="Sơ đồ biến công cụ"></svg>
          <p style="font-size:12px;color:var(--ink-soft);margin:8px 0 0;">Z = biến công cụ · X = điều trị · Y = kết cục · U = nhiễu không đo được</p>
        </div>
        <div class="panel">
          <p class="panel-eyebrow">Biến công cụ có hợp lệ không?</p>
          <div class="stat-card js-verdict">
            <span class="stat-label">TÌNH TRẠNG</span>
            <span class="stat-value js-status" style="font-size:20px;">—</span>
            <span class="stat-desc js-statusDesc"></span>
          </div>
          <p class="narrative js-reason" style="font-size:13.5px;margin-top:12px;"></p>
        </div>
      </div>

      <div class="panel panel-narrative">
        <p class="narrative js-narrative" aria-live="polite"></p>
      </div>
    `;

    const $ = sel => root.querySelector(sel);
    const $$ = sel => root.querySelectorAll(sel);

    // vị trí node
    const pos = { Z:{x:60,y:150}, X:{x:200,y:150}, Y:{x:360,y:150}, U:{x:280,y:60} };

    function drawDAG(rel, excl, indep){
      const r=24;
      function node(name,label,fill,stroke){
        const p=pos[name];
        return '<circle cx="'+p.x+'" cy="'+p.y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/>'+
               '<text x="'+p.x+'" y="'+(p.y+5)+'" font-size="15" font-weight="600" fill="#152426" text-anchor="middle">'+name+'</text>';
      }
      function arrow(from,to,color,dashed){
        const a=pos[from],b=pos[to];
        const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len;
        const x1=a.x+ux*r,y1=a.y+uy*r,x2=b.x-ux*r,y2=b.y-uy*r;
        const ang=Math.atan2(y2-y1,x2-x1),ah=8;
        const p1x=x2-ah*Math.cos(ang-0.4),p1y=y2-ah*Math.sin(ang-0.4);
        const p2x=x2-ah*Math.cos(ang+0.4),p2y=y2-ah*Math.sin(ang+0.4);
        return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+color+'" stroke-width="2.2"'+(dashed?' stroke-dasharray="5 4"':'')+'/>'+
               '<polygon points="'+x2+','+y2+' '+p1x+','+p1y+' '+p2x+','+p2y+'" fill="'+color+'"/>';
      }
      let svg='';
      // Z→X (tính liên quan): xanh nếu bật, xám mờ nếu tắt
      svg += arrow('Z','X', rel?'#0E8A82':'#CBD5D5', !rel);
      // X→Y (tác động ta muốn đo)
      svg += arrow('X','Y','#3E5C76',false);
      // U→X và U→Y (nhiễu không đo, luôn có)
      svg += arrow('U','X','#BD4257',false);
      svg += arrow('U','Y','#BD4257',false);
      // đường vi phạm loại trừ: Z→Y trực tiếp (đỏ nếu exclusion bị TẮT)
      if(!excl){
        // vẽ cong Z→Y phía dưới
        const a=pos.Z,b=pos.Y;
        svg += '<path d="M '+(a.x)+' '+(a.y+r)+' Q '+((a.x+b.x)/2)+' '+(a.y+90)+' '+(b.x)+' '+(b.y+r)+'" fill="none" stroke="#BD4257" stroke-width="2.2" stroke-dasharray="5 4"/>';
        svg += '<text x="'+((a.x+b.x)/2)+'" y="'+(a.y+85)+'" font-size="10" fill="#BD4257" text-anchor="middle">đường cấm (vi phạm loại trừ)</text>';
      }
      // đường vi phạm độc lập: U→Z (đỏ nếu independence bị TẮT)
      if(!indep){
        svg += arrow('U','Z','#BD4257',true);
      }
      svg += node('Z','Z','#EAF6F5','#0E8A82');
      svg += node('X','X','#EEF1F5','#3E5C76');
      svg += node('Y','Y','#EEF1F5','#3E5C76');
      svg += node('U','U','#FDECEC','#BD4257');
      $('.js-dag').innerHTML = svg;
    }

    function render(){
      const rel = $('.js-relevance').checked;
      const excl = $('.js-exclusion').checked;
      const indep = $('.js-independence').checked;
      drawDAG(rel, excl, indep);

      const valid = rel && excl && indep;
      const card = $('.js-verdict');
      $('.js-status').textContent = valid ? 'Hợp lệ' : 'Không hợp lệ';
      $('.js-status').style.color = valid ? 'var(--teal-dark)' : 'var(--rose)';
      card.style.background = valid ? '#EAF6F5' : '#FDECEC';
      card.style.borderColor = valid ? '#BEE3DF' : '#F0C9C9';
      $('.js-statusDesc').textContent = valid
        ? 'cả ba giả định đều thỏa mãn — có thể ước lượng tác động nhân quả'
        : 'ít nhất một giả định bị vi phạm — ước lượng sẽ chệch';

      let reason;
      if(valid){
        reason = 'Cả ba điều kiện thỏa mãn: Z ảnh hưởng điều trị, Z chỉ tác động kết cục qua điều trị, và Z không dính nhiễu. Biến công cụ này <b class="highlight-text">dùng được</b> để ước lượng tác động của điều trị lên kết cục, dù có nhiễu U không đo được.';
      } else {
        const problems=[];
        if(!rel) problems.push('Z không thực sự ảnh hưởng điều trị (biến công cụ yếu/vô dụng)');
        if(!excl) problems.push('Z ảnh hưởng kết cục qua đường khác (vi phạm loại trừ)');
        if(!indep) problems.push('Z bị nhiễu U tác động (vi phạm độc lập)');
        reason = 'Vấn đề: <b class="warn-text">'+problems.join('; ')+'</b>. Khi bất kỳ điều nào xảy ra, ước lượng bằng biến công cụ sẽ chệch — không còn phản ánh đúng tác động nhân quả.';
      }
      $('.js-reason').innerHTML = reason;

      $('.js-narrative').innerHTML =
        'Một biến công cụ hợp lệ cần ĐỒNG THỜI ba điều: <b class="highlight-text">liên quan</b> (ảnh hưởng điều trị), '+
        '<b class="highlight-text">loại trừ</b> (chỉ tác động kết cục qua điều trị), và <b class="highlight-text">độc lập</b> (không dính nhiễu). '+
        'Điểm khó nhất trong thực tế: giả định loại trừ thường <b>không thể kiểm chứng bằng dữ liệu</b> — phải lập luận từ hiểu biết chuyên môn. Đó là lý do biến công cụ mạnh nhưng dễ bị tranh cãi.';
    }

    $$('.js-relevance, .js-exclusion, .js-independence').forEach(cb=>cb.addEventListener('change', render));
    render();
  }
});
