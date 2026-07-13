/* Module: Nguy cơ cạnh tranh — nhóm: survival, status: ready */

EPI_MODULES.push({
  id: 'competing-risks',
  group: 'survival',
  title: 'Nguy cơ cạnh tranh: khi Kaplan-Meier sai',
  summary: 'Vì sao dùng Kaplan-Meier khi có nhiều nguyên nhân biến cố sẽ ước lượng quá cao nguy cơ.',
  status: 'ready',
  intro: {
    plain: 'Trong phân tích sống còn, đôi khi có nhiều nguyên nhân biến cố "cạnh tranh" nhau. Ví dụ nghiên cứu tử vong do ung thư, nhưng bệnh nhân cũng có thể chết vì nhồi máu cơ tim trước đó. Khi một người đã chết vì nguyên nhân khác, họ không còn khả năng chết vì ung thư nữa — đó gọi là "nguy cơ cạnh tranh".',
    why: 'Đây là một lỗi phổ biến và nghiêm trọng: nhiều người dùng Kaplan-Meier (coi nguyên nhân cạnh tranh như "mất theo dõi") để ước lượng xác suất tích lũy của một nguyên nhân. Cách này ƯỚC LƯỢNG QUÁ CAO nguy cơ, đôi khi rất nhiều. Với các mô hình tiên lượng lâm sàng, sai lầm này dẫn đến ước lượng nguy cơ sai cho bệnh nhân. Công cụ đúng là "hàm tỷ lệ mới mắc tích lũy" (CIF).',
    example: 'Nghiên cứu nguy cơ tử vong do ung thư ở người cao tuổi. Nhiều người chết vì bệnh tim trước khi ung thư kịp gây tử vong. Nếu dùng 1-Kaplan-Meier, ta có thể kết luận "70% sẽ chết vì ung thư trong 15 năm" — nhưng con số đúng (CIF) chỉ là 38%, vì nhiều người đã chết vì nguyên nhân khác trước đó.',
    howto: 'Kéo hai thanh để đổi tốc độ của nguyên nhân quan tâm và nguyên nhân cạnh tranh. So sánh hai đường: "1 trừ Kaplan-Meier" (cách sai, màu cam) luôn nằm trên "CIF" (cách đúng, màu xanh). Tăng nguy cơ cạnh tranh và xem khoảng cách giữa hai đường nới rộng ra sao.',
  },
  render(root){
    root.innerHTML = `
      <div class="module-hero">
        <h2>Nếu bệnh nhân có thể chết vì nhiều nguyên nhân, đừng dùng Kaplan-Meier cho một nguyên nhân</h2>
        <p>Khi các nguyên nhân biến cố cạnh tranh nhau, coi nguyên nhân này như "mất theo dõi" sẽ ước lượng quá cao nguy cơ của nguyên nhân kia. Hàm tỷ lệ mới mắc tích lũy (CIF) mới cho con số đúng.</p>
      </div>

      <div class="panel">
        <div class="fields-row">
          <div class="field">
            <label>Tốc độ nguyên nhân quan tâm <span class="hint">(vd: ung thư)</span></label>
            <input type="range" class="js-h1" min="4" max="20" value="8">
            <span class="value js-h1Out">8</span>
          </div>
          <div class="field">
            <label>Tốc độ nguyên nhân cạnh tranh <span class="hint">(vd: bệnh tim)</span></label>
            <input type="range" class="js-h2" min="0" max="25" value="12">
            <span class="value js-h2Out">12</span>
          </div>
        </div>
        <div class="presets">
          <button class="btn js-preset" data-h1="8" data-h2="0">Không có cạnh tranh</button>
          <button class="btn js-preset" data-h1="8" data-h2="12">Cạnh tranh vừa</button>
          <button class="btn js-preset" data-h1="8" data-h2="24">Cạnh tranh mạnh</button>
        </div>
      </div>

      <div class="panel">
        <p class="panel-eyebrow">Xác suất tích lũy của nguyên nhân quan tâm</p>
        <svg class="chart js-plot" viewBox="0 0 640 300" role="img" aria-label="So sánh 1-KM và CIF"></svg>
        <div class="chart-legend">
          <span><i class="line" style="background:var(--amber);"></i>1 − Kaplan-Meier (SAI — phóng đại)</span>
          <span><i class="line line-teal"></i>CIF (ĐÚNG)</span>
        </div>
      </div>

      <div class="grid-two">
        <div class="panel">
          <p class="panel-eyebrow">Tại thời điểm cuối theo dõi</p>
          <div class="stat-cards" style="flex-direction:column;">
            <div class="stat-card">
              <span class="stat-label">1 − KM (CÁCH SAI)</span>
              <span class="stat-value js-km" style="color:var(--amber);">—</span>
              <span class="stat-desc">ước lượng quá cao nguy cơ</span>
            </div>
            <div class="stat-card">
              <span class="stat-label">CIF (CÁCH ĐÚNG)</span>
              <span class="stat-value c-tp js-cif">—</span>
              <span class="stat-desc">xác suất thực sự chết vì nguyên nhân này</span>
            </div>
            <div class="stat-card">
              <span class="stat-label">MỨC PHÓNG ĐẠI</span>
              <span class="stat-value js-overest" style="color:var(--rose);">—</span>
              <span class="stat-desc">chênh lệch tuyệt đối</span>
            </div>
          </div>
        </div>
        <div class="panel">
          <p class="panel-eyebrow">Vì sao</p>
          <p class="narrative js-explain" style="font-size:13.5px;margin:0;"></p>
        </div>
      </div>

      <div class="panel panel-narrative">
        <p class="narrative js-narrative" aria-live="polite"></p>
      </div>
    `;

    const $ = sel => root.querySelector(sel);
    const $$ = sel => root.querySelectorAll(sel);

    const TMAX = 15;

    function calc(t, h1, h2){
      // 1-KM: coi nguyên nhân 2 là censoring → chỉ dùng h1
      const oneKM = 1 - Math.exp(-h1*t);
      // CIF đúng = h1/(h1+h2) * (1 - exp(-(h1+h2)*t))
      const cif = (h1+h2)>0 ? h1/(h1+h2) * (1 - Math.exp(-(h1+h2)*t)) : oneKM;
      return { oneKM, cif };
    }

    function drawPlot(h1, h2){
      const W=640,H=300, mL=48,mR=16,mT=16,mB=40;
      const pw=W-mL-mR, ph=H-mT-mB;
      const x=t=>mL+(t/TMAX)*pw;
      const y=v=>mT+(1-v)*ph;
      let kmPts='', cifPts='';
      for(let t=0;t<=TMAX;t+=0.25){
        const {oneKM,cif}=calc(t,h1,h2);
        kmPts += x(t)+','+y(oneKM)+' ';
        cifPts += x(t)+','+y(cif)+' ';
      }
      const yg=[0,0.25,0.5,0.75,1].map(v=>
        '<line x1="'+mL+'" y1="'+y(v)+'" x2="'+(W-mR)+'" y2="'+y(v)+'" stroke="#E4EAEA"/>'+
        '<text x="'+(mL-6)+'" y="'+(y(v)+3)+'" font-size="9.5" fill="#51666B" text-anchor="end">'+v.toFixed(2)+'</text>'
      ).join('');
      const xg=[0,5,10,15].map(t=>
        '<text x="'+x(t)+'" y="'+(H-mB+16)+'" font-size="9.5" fill="#51666B" text-anchor="middle">'+t+'</text>'
      ).join('');
      $('.js-plot').innerHTML = yg+xg+
        '<polyline points="'+kmPts+'" fill="none" stroke="#D97D3D" stroke-width="2.5"/>'+
        '<polyline points="'+cifPts+'" fill="none" stroke="#0E8A82" stroke-width="2.5"/>'+
        '<text x="'+(mL-38)+'" y="'+(mT+ph/2)+'" font-size="10" fill="#51666B" transform="rotate(-90 '+(mL-38)+' '+(mT+ph/2)+')" text-anchor="middle">xác suất tích lũy</text>'+
        '<text x="'+(mL+pw/2)+'" y="'+(H-4)+'" font-size="10" fill="#51666B" text-anchor="middle">Thời gian</text>';
    }

    function render(){
      const h1=parseInt($('.js-h1').value,10)/100;
      const h2=parseInt($('.js-h2').value,10)/100;
      $('.js-h1Out').textContent=$('.js-h1').value;
      $('.js-h2Out').textContent=$('.js-h2').value;
      drawPlot(h1,h2);

      const {oneKM,cif}=calc(TMAX,h1,h2);
      const overest=oneKM-cif;
      $('.js-km').textContent=(oneKM*100).toFixed(1)+'%';
      $('.js-cif').textContent=(cif*100).toFixed(1)+'%';
      $('.js-overest').textContent='+'+(overest*100).toFixed(1)+' điểm %';

      if(h2===0){
        $('.js-explain').innerHTML='Không có nguy cơ cạnh tranh: hai đường <b class="highlight-text">trùng nhau</b>. Khi chỉ có một nguyên nhân biến cố, Kaplan-Meier và CIF cho cùng kết quả — đây là trường hợp KM dùng được.';
        $('.js-narrative').innerHTML='Khi không có nguyên nhân cạnh tranh, 1−KM và CIF bằng nhau. Vấn đề chỉ nảy sinh khi có từ hai nguyên nhân biến cố trở lên.';
      } else {
        $('.js-explain').innerHTML='1−KM coi người chết vì nguyên nhân cạnh tranh như "mất theo dõi", ngầm giả định họ VẪN CÓ THỂ chết vì nguyên nhân quan tâm sau đó — điều <b class="warn-text">không thể xảy ra</b> (họ đã chết rồi). Vì vậy nó đếm thừa và <b class="warn-text">phóng đại</b> nguy cơ.';
        $('.js-narrative').innerHTML='Tại cuối theo dõi, cách sai (1−KM) cho <b class="warn-text">'+(oneKM*100).toFixed(1)+'%</b> trong khi con số đúng (CIF) chỉ <b class="highlight-text">'+(cif*100).toFixed(1)+
          '%</b> — phóng đại <b class="warn-text">'+(overest*100).toFixed(1)+' điểm phần trăm</b>. Nguy cơ cạnh tranh càng mạnh, khoảng cách càng lớn. Với mô hình tiên lượng lâm sàng, luôn dùng CIF khi có nguy cơ cạnh tranh.';
      }
    }

    $$('.js-preset').forEach(btn=>{
      btn.addEventListener('click', ()=>{ $('.js-h1').value=btn.dataset.h1; $('.js-h2').value=btn.dataset.h2; render(); });
    });
    [$('.js-h1'), $('.js-h2')].forEach(s=>s.addEventListener('input', render));
    render();
  }
});
