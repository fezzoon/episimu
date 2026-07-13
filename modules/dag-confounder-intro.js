/* Module: DAG — nhận diện nhiễu & biến gây nhiễu — nhóm: bias, status: ready */

EPI_MODULES.push({
  id: 'dag-confounder-intro',
  group: 'bias',
  title: 'DAG: nhiễu, trung gian & collider',
  summary: 'Ba cấu trúc nhân quả cơ bản và vì sao "điều chỉnh thêm biến" không phải lúc nào cũng tốt.',
  intro: {
    plain: 'Khi nghiên cứu xem A có gây ra B không, thường có một yếu tố thứ ba (Z) xen vào và làm sai lệch kết luận. "Đồ thị nhân quả" (DAG) là một sơ đồ đơn giản dùng mũi tên để vẽ ai ảnh hưởng đến ai, giúp ta nhìn ra vai trò của Z và quyết định có nên "điều chỉnh" (loại bỏ ảnh hưởng của) nó hay không.',
    why: 'Nhiều người tin rằng "cứ đưa càng nhiều biến vào phân tích càng an toàn". Điều này SAI. Tùy vai trò của Z, việc điều chỉnh nó có thể sửa sai lệch, nhưng cũng có thể TẠO RA sai lệch không hề có. Chọn đúng biến để điều chỉnh là một trong những kỹ năng cốt lõi để nghiên cứu cho ra kết luận nhân quả đáng tin.',
    example: 'Nếu thấy người mang bật lửa dễ bị ung thư phổi hơn, ta có thể kết luận sai rằng bật lửa gây ung thư. Thực ra "hút thuốc" mới là yếu tố thứ ba ảnh hưởng cả hai (Z gây nhiễu). Nhưng ở tình huống khác, điều chỉnh nhầm một biến lại tạo ra mối liên hệ giả không có thật.',
    howto: 'Chọn một trong ba vai trò của biến Z (gây nhiễu, trung gian, hội tụ), rồi bật/tắt ô "điều chỉnh cho Z". Ô kết luận sẽ cho biết quyết định điều chỉnh của bạn là hợp lý hay đang gây sai lệch — và vì sao.',
  },
  status: 'ready',
  render(root){
    // Ba kịch bản DAG cố định, mỗi kịch bản có vai trò của biến Z khác nhau.
    const scenarios = {
      confounder: {
        label: 'Z là biến gây nhiễu (confounder)',
        desc: 'Z ảnh hưởng cả phơi nhiễm E lẫn kết cục Y. Z tạo ra một đường sau (backdoor) E ← Z → Y làm sai lệch kết hợp E–Y.',
        adjust: 'PHẢI điều chỉnh Z để chặn đường sau và thu được ước lượng nhân quả E→Y không chệch.',
        adjustGood: true,
        edges: [['Z','E'],['Z','Y'],['E','Y']],
      },
      mediator: {
        label: 'Z là biến trung gian (mediator)',
        desc: 'E tác động lên Y một phần THÔNG QUA Z: E → Z → Y (kèm tác động trực tiếp E → Y).',
        adjust: 'KHÔNG điều chỉnh Z nếu muốn tổng tác động của E lên Y — điều chỉnh sẽ chặn mất phần tác động đi qua Z (chỉ điều chỉnh khi cố ý phân tích trung gian).',
        adjustGood: false,
        edges: [['E','Z'],['Z','Y'],['E','Y']],
      },
      collider: {
        label: 'Z là biến hội tụ (collider)',
        desc: 'Cả E lẫn Y cùng ảnh hưởng lên Z: E → Z ← Y. Đường qua Z vốn ĐÃ đóng sẵn.',
        adjust: 'KHÔNG được điều chỉnh Z: điều chỉnh (hoặc chọn mẫu theo) một collider sẽ MỞ một đường giả, tạo kết hợp E–Y không có thật (collider bias / Berkson).',
        adjustGood: false,
        edges: [['E','Z'],['Y','Z'],['E','Y']],
      },
    };

    root.innerHTML = `
      <div class="module-hero">
        <h2>Cùng một biến Z: khi nào phải điều chỉnh, khi nào điều chỉnh lại gây hại?</h2>
        <p>Trong đồ thị nhân quả (DAG), vai trò của một biến quyết định việc có nên đưa nó vào mô hình hay không. "Điều chỉnh càng nhiều biến càng an toàn" là một hiểu lầm phổ biến — với <strong>biến trung gian</strong> và <strong>biến hội tụ</strong>, điều chỉnh lại làm hỏng ước lượng.</p>
      </div>

      <div class="panel">
        <div class="presets">
          <span class="presets-label">Vai trò của Z:</span>
          <button class="btn js-scenario" data-key="confounder">Gây nhiễu</button>
          <button class="btn js-scenario" data-key="mediator">Trung gian</button>
          <button class="btn js-scenario" data-key="collider">Hội tụ (collider)</button>
        </div>
        <label style="display:flex;align-items:center;gap:8px;font-size:13.5px;cursor:pointer;">
          <input type="checkbox" class="js-adjust" style="width:16px;height:16px;accent-color:var(--teal);">
          Điều chỉnh cho Z (đưa Z vào mô hình / phân tầng theo Z)
        </label>
      </div>

      <div class="grid-two">
        <div class="panel">
          <p class="panel-eyebrow js-scenLabel">Đồ thị nhân quả</p>
          <svg class="chart js-dag" viewBox="0 0 400 260" role="img" aria-label="Đồ thị nhân quả DAG"></svg>
          <p style="font-size:12px;color:var(--ink-soft);margin:8px 0 0;">E = phơi nhiễm · Y = kết cục · Z = biến thứ ba đang xét. Ô có viền vàng = đang được điều chỉnh.</p>
        </div>

        <div class="panel">
          <p class="panel-eyebrow">Diễn giải</p>
          <p class="narrative js-desc" style="font-size:14px;margin:0 0 14px;"></p>
          <div class="js-verdict"></div>
        </div>
      </div>

      <div class="panel panel-narrative">
        <p class="narrative js-narrative" aria-live="polite"></p>
      </div>
    `;

    const $ = sel => root.querySelector(sel);
    const $$ = sel => root.querySelectorAll(sel);

    // vị trí node cố định: E trái, Y phải, Z ở giữa trên (confounder/collider) — dùng chung layout
    const pos = { E:{x:80,y:180}, Y:{x:320,y:180}, Z:{x:200,y:60} };

    function drawDAG(scen, adjusted){
      const r = 26;
      function node(name, highlight){
        const p = pos[name];
        const stroke = highlight ? '#D97D3D' : '#3E5C76';
        const sw = highlight ? 3.5 : 2;
        const fill = name==='E' ? '#EAF6F5' : (name==='Y' ? '#EAF1F5' : '#F7FAFA');
        return '<circle cx="'+p.x+'" cy="'+p.y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+sw+'"/>'+
               '<text x="'+p.x+'" y="'+(p.y+5)+'" font-size="16" font-weight="600" fill="#152426" text-anchor="middle">'+name+'</text>';
      }
      function arrow(from, to, color){
        const a=pos[from], b=pos[to];
        const dx=b.x-a.x, dy=b.y-a.y, len=Math.hypot(dx,dy);
        const ux=dx/len, uy=dy/len;
        const x1=a.x+ux*r, y1=a.y+uy*r, x2=b.x-ux*r, y2=b.y-uy*r;
        const ang=Math.atan2(y2-y1,x2-x1);
        const ah=8;
        const p1x=x2-ah*Math.cos(ang-0.4), p1y=y2-ah*Math.sin(ang-0.4);
        const p2x=x2-ah*Math.cos(ang+0.4), p2y=y2-ah*Math.sin(ang+0.4);
        return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+color+'" stroke-width="2.2"/>'+
               '<polygon points="'+x2+','+y2+' '+p1x+','+p1y+' '+p2x+','+p2y+'" fill="'+color+'"/>';
      }
      const zHighlighted = adjusted;
      let svg='';
      scen.edges.forEach(([f,t])=> svg += arrow(f,t,'#3E5C76'));
      // đường giả do điều chỉnh collider: vẽ đường E–Y kiểu nét đứt đỏ
      if(scen.key==='collider' && adjusted){
        const a=pos.E, b=pos.Y;
        svg += '<line x1="'+(a.x+26)+'" y1="'+(a.y+8)+'" x2="'+(b.x-26)+'" y2="'+(b.y+8)+'" stroke="#BD4257" stroke-width="2" stroke-dasharray="5 4"/>'+
               '<text x="200" y="220" font-size="11" fill="#BD4257" text-anchor="middle">kết hợp giả do điều chỉnh collider</text>';
      }
      svg += node('E',false)+node('Y',false)+node('Z',zHighlighted);
      $('.js-dag').innerHTML = svg;
    }

    function render(){
      const key = currentKey;
      const scen = scenarios[key]; scen.key = key;
      const adjusted = $('.js-adjust').checked;

      $('.js-scenLabel').textContent = scen.label;
      $('.js-desc').innerHTML = scen.desc;
      drawDAG(scen, adjusted);

      // verdict: điều chỉnh có đúng không, tùy kịch bản
      let correct, verdictText;
      if(key==='confounder'){
        correct = adjusted;
        verdictText = adjusted
          ? 'Điều chỉnh Z ở đây là <b class="highlight-text">đúng</b>: chặn đường sau E ← Z → Y, thu được ước lượng nhân quả E→Y không chệch.'
          : 'Chưa điều chỉnh Z: đường sau E ← Z → Y còn mở, kết hợp E–Y <b class="warn-text">bị nhiễu</b>. Cần điều chỉnh Z.';
      } else if(key==='mediator'){
        correct = !adjusted;
        verdictText = adjusted
          ? 'Điều chỉnh Z ở đây <b class="warn-text">chặn mất</b> phần tác động E→Z→Y, làm ước lượng tổng tác động bị thiếu. Chỉ điều chỉnh khi cố ý phân tích trung gian.'
          : 'Không điều chỉnh Z là <b class="highlight-text">đúng</b> nếu muốn tổng tác động của E lên Y (gồm cả phần đi qua Z).';
      } else {
        correct = !adjusted;
        verdictText = adjusted
          ? 'Điều chỉnh Z (collider) <b class="warn-text">mở một đường giả</b> E⋯Y, tạo ra kết hợp không có thật — đây chính là collider bias / Berkson.'
          : 'Không điều chỉnh Z là <b class="highlight-text">đúng</b>: đường qua collider vốn đã đóng, để yên là ước lượng E→Y sạch.';
      }

      $('.js-verdict').innerHTML =
        '<div class="stat-card" style="background:'+(correct?'#EAF6F5':'#FDECEC')+';border-color:'+(correct?'#BEE3DF':'#F0C9C9')+';">'+
        '<span class="stat-label">Quyết định điều chỉnh</span>'+
        '<span class="stat-value" style="font-size:18px;color:'+(correct?'var(--teal-dark)':'var(--rose)')+';">'+
        (correct?'Hợp lý':'Gây sai lệch')+'</span>'+
        '<span class="stat-desc">'+(adjusted?'Đang điều chỉnh Z':'Không điều chỉnh Z')+'</span></div>';

      $('.js-narrative').innerHTML = verdictText + ' <br><span style="color:var(--ink-soft);">Nguyên tắc: '+scen.adjust+'</span>';
    }

    let currentKey = 'confounder';
    $$('.js-scenario').forEach(btn=>{
      btn.addEventListener('click', ()=>{ currentKey = btn.dataset.key; render(); });
    });
    $('.js-adjust').addEventListener('change', render);
    render();
  }
});
