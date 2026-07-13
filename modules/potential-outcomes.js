/* Module: Khung phản thực / Potential Outcomes — nhóm: causal, status: ready */

EPI_MODULES.push({
  id: 'potential-outcomes',
  group: 'causal',
  title: 'Kết cục tiềm năng: vấn đề cơ bản của nhân quả',
  summary: 'Vì sao ta không bao giờ quan sát được điều gì "lẽ ra đã xảy ra" — và cách các nghiên cứu vượt qua nó.',
  status: 'ready',
  intro: {
    plain: 'Để nói "thuốc này chữa khỏi bệnh cho ông A", về mặt logic ta cần so sánh hai thế giới: ông A UỐNG thuốc, và cùng ông A đó KHÔNG uống thuốc. Hai kết cục này gọi là "kết cục tiềm năng". Vấn đề: trong đời thực ta chỉ thấy được MỘT — ông A hoặc uống hoặc không, không thể vừa uống vừa không cùng lúc.',
    why: 'Đây là "vấn đề cơ bản của suy luận nhân quả" — nền tảng mà mọi phương pháp nhân quả (thử nghiệm ngẫu nhiên, DID, ghép cặp...) đều xoay quanh để giải quyết. Hiểu nó giúp bạn thấy vì sao "tác động nhân quả cá nhân" không bao giờ đo trực tiếp được, và vì sao ta phải dùng nhóm so sánh để ước lượng tác động trung bình.',
    example: 'Ông A uống thuốc và khỏi bệnh. Nhưng liệu ông ấy có tự khỏi kể cả khi không uống? Ta không bao giờ biết chắc, vì không thể quay ngược thời gian cho ông A không uống. Kết cục "nếu không uống" là phản thực — có thật về mặt khái niệm nhưng không quan sát được. Nghiên cứu giải quyết bằng cách tìm những người GIỐNG ông A nhưng không uống, để đại diện cho thế giới phản thực đó.',
    howto: 'Bảng bên dưới có hai cột kết cục tiềm năng cho mỗi người. Bật/tắt "ai thực sự được điều trị" và xem những ô nào trở thành quan sát được (thực tế) và ô nào thành phản thực (không quan sát được, tô mờ). Chú ý: với mỗi người, luôn có đúng một ô bị che.',
  },
  render(root){
    // 6 người, mỗi người có Y0 (kết cục nếu KHÔNG điều trị) và Y1 (nếu CÓ điều trị)
    // Cố định để đối chiếu. Y = 1 nghĩa là "khỏi bệnh".
    const people = [
      { id:'A', y0:0, y1:1 },  // điều trị giúp khỏi
      { id:'B', y0:1, y1:1 },  // vốn khỏi dù thế nào
      { id:'C', y0:0, y1:0 },  // không khỏi dù thế nào
      { id:'D', y0:0, y1:1 },  // điều trị giúp khỏi
      { id:'E', y0:1, y1:1 },  // vốn khỏi
      { id:'F', y0:0, y1:1 },  // điều trị giúp khỏi
    ];
    // ai thực sự được điều trị (mặc định: A,B,C điều trị; D,E,F không)
    let treated = { A:true, B:true, C:true, D:false, E:false, F:false };

    root.innerHTML = `
      <div class="module-hero">
        <h2>Ta không bao giờ thấy được điều "lẽ ra đã xảy ra" — vậy làm sao biết một can thiệp có tác dụng?</h2>
        <p>Mỗi người có hai <strong>kết cục tiềm năng</strong>: một nếu được điều trị, một nếu không. Đời thực chỉ cho ta thấy một, cái còn lại mãi là <strong>phản thực</strong>. Đây là bài toán trung tâm của suy luận nhân quả.</p>
      </div>

      <div class="panel">
        <div class="presets">
          <span class="presets-label">Ai được điều trị:</span>
          <button class="btn js-preset" data-mode="some">Một nửa điều trị</button>
          <button class="btn js-preset" data-mode="all">Tất cả điều trị</button>
          <button class="btn js-preset" data-mode="none">Không ai điều trị</button>
          <button class="btn js-preset" data-mode="random">Ngẫu nhiên</button>
        </div>
        <p style="font-size:12.5px;color:var(--ink-soft);margin:0;">Ô <b>quan sát được</b> = kết cục thực tế xảy ra. Ô <b style="opacity:0.5;">tô mờ</b> = phản thực, không bao giờ thấy được.</p>
      </div>

      <div class="grid-two">
        <div class="panel">
          <p class="panel-eyebrow">Bảng kết cục tiềm năng (1 = khỏi bệnh)</p>
          <div style="overflow-x:auto;">
            <table class="data-table js-table" style="font-size:13px;">
              <thead><tr><th>Người</th><th>Được điều trị?</th><th>Y⁰ (nếu KHÔNG)</th><th>Y¹ (nếu CÓ)</th><th>Tác động cá nhân</th></tr></thead>
              <tbody class="js-tbody"></tbody>
            </table>
          </div>
          <p style="font-size:12px;color:var(--ink-soft);margin:8px 0 0;">Cột "tác động cá nhân" (Y¹−Y⁰) luôn cần cả hai ô — nên KHÔNG bao giờ tính được trực tiếp cho một người.</p>
        </div>

        <div class="panel">
          <p class="panel-eyebrow">Điều ta ước lượng được</p>
          <div class="stat-cards" style="flex-direction:column;">
            <div class="stat-card">
              <span class="stat-label">TÁC ĐỘNG NHÂN QUẢ THẬT (ATE)</span>
              <span class="stat-value c-tp js-ate">—</span>
              <span class="stat-desc">trung bình Y¹−Y⁰ — cần thông tin ẩn, chỉ "Chúa" biết</span>
            </div>
            <div class="stat-card">
              <span class="stat-label">SO SÁNH NGÂY THƠ (quan sát được)</span>
              <span class="stat-value js-naive" style="color:var(--amber);">—</span>
              <span class="stat-desc">tỷ lệ khỏi ở nhóm điều trị − nhóm không</span>
            </div>
          </div>
          <p class="narrative js-gap" style="font-size:13px;margin-top:6px;"></p>
        </div>
      </div>

      <div class="panel panel-narrative">
        <p class="narrative js-narrative" aria-live="polite"></p>
      </div>
    `;

    const $ = sel => root.querySelector(sel);
    const $$ = sel => root.querySelectorAll(sel);

    function renderTable(){
      $('.js-tbody').innerHTML = people.map(p=>{
        const t = treated[p.id];
        // ô quan sát: nếu điều trị → Y1 rõ, Y0 mờ; ngược lại
        const y0cell = t
          ? '<td class="num" style="opacity:0.35;font-style:italic;">'+p.y0+' (phản thực)</td>'
          : '<td class="num c-tp">'+p.y0+'</td>';
        const y1cell = t
          ? '<td class="num c-tp">'+p.y1+'</td>'
          : '<td class="num" style="opacity:0.35;font-style:italic;">'+p.y1+' (phản thực)</td>';
        const impact = p.y1 - p.y0;
        const impactTxt = (impact>0?'+':'')+impact;
        return '<tr><td class="rowlabel">'+p.id+'</td>'+
          '<td class="num">'+(t?'✓ có':'– không')+'</td>'+
          y0cell + y1cell +
          '<td class="num" style="color:var(--ink-soft);">'+impactTxt+'</td></tr>';
      }).join('');
    }

    function render(){
      renderTable();
      // ATE thật = trung bình (y1 - y0) trên toàn bộ — chỉ tính được vì ta "biết" cả 2 cột
      const ate = people.reduce((s,p)=>s+(p.y1-p.y0),0)/people.length;
      // so sánh ngây thơ = tỷ lệ khỏi quan sát được ở nhóm điều trị − nhóm không
      const treatedPpl = people.filter(p=>treated[p.id]);
      const untreatedPpl = people.filter(p=>!treated[p.id]);
      const obsTreat = treatedPpl.length ? treatedPpl.reduce((s,p)=>s+p.y1,0)/treatedPpl.length : null;
      const obsCtrl = untreatedPpl.length ? untreatedPpl.reduce((s,p)=>s+p.y0,0)/untreatedPpl.length : null;
      const naive = (obsTreat!==null && obsCtrl!==null) ? obsTreat - obsCtrl : null;

      $('.js-ate').textContent = (ate>=0?'+':'')+ate.toFixed(2);
      $('.js-naive').textContent = naive!==null ? (naive>=0?'+':'')+naive.toFixed(2) : 'không tính được';

      if(naive!==null){
        const gap = Math.abs(naive - ate);
        if(gap < 0.02){
          $('.js-gap').innerHTML = 'Lần này so sánh ngây thơ <b class="highlight-text">gần khớp</b> tác động thật — thường xảy ra khi việc ai được điều trị là ngẫu nhiên, không liên quan đến kết cục tiềm năng.';
        } else {
          $('.js-gap').innerHTML = 'So sánh ngây thơ <b class="warn-text">lệch</b> khỏi tác động thật vì việc ai được điều trị không ngẫu nhiên — nhóm điều trị và nhóm chứng vốn đã khác nhau (sai lệch chọn lọc / nhiễu).';
        }
      } else {
        $('.js-gap').innerHTML = 'Cần có cả người điều trị lẫn không điều trị mới so sánh được.';
      }

      $('.js-narrative').innerHTML =
        'Tác động nhân quả trung bình thật (ATE) = <b class="highlight-text">'+(ate>=0?'+':'')+ate.toFixed(2)+
        '</b>, tính từ cả hai cột kết cục tiềm năng — nhưng trong thực tế một nửa số ô đó bị che (phản thực). '+
        'Điều tốt nhất một nghiên cứu quan sát được là <b class="highlight-text">so sánh ngây thơ</b> giữa hai nhóm. '+
        'Hai con số chỉ trùng nhau khi việc phân nhóm điều trị độc lập với kết cục tiềm năng — đó chính là lý do <b class="highlight-text">phân nhóm ngẫu nhiên</b> (RCT) mạnh đến vậy: nó làm cho so sánh ngây thơ trở thành ước lượng không chệch của tác động thật.';
    }

    const presets = {
      some: { A:true, B:true, C:true, D:false, E:false, F:false },
      all:  { A:true, B:true, C:true, D:true, E:true, F:true },
      none: { A:false, B:false, C:false, D:false, E:false, F:false },
    };
    $$('.js-preset').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const mode = btn.dataset.mode;
        if(mode==='random'){
          people.forEach(p=>{ treated[p.id] = Math.random()<0.5; });
        } else {
          treated = Object.assign({}, presets[mode]);
        }
        render();
      });
    });
    render();
  }
});
