/* Module: Hazard ratio & Proportional Hazards — nhóm: survival, status: ready */

EPI_MODULES.push({
  id: 'hazard-ratio-ph',
  group: 'survival',
  title: 'Hazard ratio & giả định tỷ lệ nguy cơ',
  summary: 'Ý nghĩa của hazard ratio và giả định "tỷ lệ nguy cơ không đổi" mà mô hình Cox dựa vào.',
  status: 'ready',
  intro: {
    plain: 'Khi so sánh hai nhóm về thời gian sống còn (ví dụ nhóm điều trị và nhóm chứng), "hazard ratio" (tỷ số nguy cơ tức thời) cho biết tại mỗi thời điểm, nhóm này có nguy cơ xảy ra biến cố cao hay thấp gấp mấy lần nhóm kia. HR nhỏ hơn 1 nghĩa là bảo vệ (nguy cơ thấp hơn), lớn hơn 1 nghĩa là nguy cơ cao hơn.',
    why: 'Hazard ratio là con số trung tâm của mô hình Cox — phương pháp phân tích sống còn phổ biến nhất, và là nền tảng của nhiều mô hình tiên lượng lâm sàng. Nhưng nó dựa trên một giả định quan trọng: "tỷ lệ nguy cơ không đổi theo thời gian" (proportional hazards). Nếu giả định này sai, một con số HR duy nhất sẽ gây hiểu lầm. Hiểu điều này giúp bạn dùng và đọc mô hình Cox đúng cách.',
    example: 'Một thuốc chống đông cho HR = 0,5 nghĩa là ở bất kỳ thời điểm nào, người dùng thuốc có nguy cơ đột quỵ tức thời bằng một nửa người không dùng. Nhưng nếu thuốc chỉ hiệu quả trong năm đầu rồi hết tác dụng, thì HR "trung bình 0,5" che giấu sự thật — đây là lúc giả định tỷ lệ nguy cơ bị vi phạm.',
    howto: 'Kéo thanh hazard ratio và xem hai đường sống còn tách nhau ra sao. Bật "vi phạm giả định PH" để thấy trường hợp hai đường cắt nhau — khi đó một con số HR duy nhất không còn mô tả đúng, và biểu đồ log-log (công cụ kiểm tra giả định) sẽ không còn song song.',
  },
  render(root){
    root.innerHTML = `
      <div class="module-hero">
        <h2>Một con số "nguy cơ giảm một nửa" — nhưng có đúng ở mọi thời điểm không?</h2>
        <p>Hazard ratio tóm tắt sự khác biệt về nguy cơ giữa hai nhóm thành một con số. Điều đó chỉ hợp lệ khi tỷ lệ nguy cơ giữ nguyên theo thời gian — giả định "proportional hazards" mà mô hình Cox dựa vào.</p>
      </div>

      <div class="panel">
        <div class="fields-row">
          <div class="field">
            <label>Hazard ratio (điều trị so với chứng) <span class="hint"></span></label>
            <input type="range" class="js-hr" min="0.3" max="2.5" step="0.1" value="0.5">
            <span class="value js-hrOut">0,5</span>
          </div>
        </div>
        <div class="presets">
          <button class="btn js-preset" data-hr="0.5" data-vio="0">HR = 0,5 (bảo vệ)</button>
          <button class="btn js-preset" data-hr="1" data-vio="0">HR = 1 (không khác)</button>
          <button class="btn js-preset" data-hr="2" data-vio="0">HR = 2 (nguy cơ gấp đôi)</button>
          <button class="btn js-preset" data-hr="0.5" data-vio="1">Vi phạm giả định PH</button>
        </div>
      </div>

      <div class="grid-two">
        <div class="panel">
          <p class="panel-eyebrow">Đường sống còn hai nhóm</p>
          <svg class="chart js-surv" viewBox="0 0 400 280" role="img" aria-label="Đường sống còn theo hazard ratio"></svg>
          <div class="chart-legend">
            <span><i class="line line-steel"></i>nhóm chứng</span>
            <span><i class="line line-teal"></i>nhóm điều trị</span>
          </div>
        </div>
        <div class="panel">
          <p class="panel-eyebrow">Kiểm tra giả định (log-log plot)</p>
          <svg class="chart js-loglog" viewBox="0 0 400 280" role="img" aria-label="Biểu đồ log-log kiểm tra PH"></svg>
          <p style="font-size:12px;color:var(--ink-soft);margin:8px 0 0;">Hai đường <b>song song</b> = giả định PH thỏa mãn. Nếu chúng <b>cắt nhau/hội tụ</b> → giả định bị vi phạm, một HR duy nhất không đủ.</p>
        </div>
      </div>

      <div class="panel">
        <div class="stat-cards">
          <div class="stat-card">
            <span class="stat-label">HAZARD RATIO</span>
            <span class="stat-value c-tp js-hrVal">0.50</span>
            <span class="stat-desc js-hrInterp">nguy cơ tức thời bằng một nửa nhóm chứng</span>
          </div>
          <div class="stat-card">
            <span class="stat-label">GIẢ ĐỊNH PH</span>
            <span class="stat-value js-phStatus" style="font-size:18px;">Thỏa mãn</span>
            <span class="stat-desc js-phDesc">tỷ lệ nguy cơ không đổi theo thời gian</span>
          </div>
        </div>
      </div>

      <div class="panel panel-narrative">
        <p class="narrative js-narrative" aria-live="polite"></p>
      </div>
    `;

    const $ = sel => root.querySelector(sel);
    const $$ = sel => root.querySelectorAll(sel);

    const H0 = 0.1; // baseline hazard hằng số
    const TMAX = 20;

    // S_ctrl(t) = exp(-H0*t). S_treat(t) = S_ctrl(t)^HR (nếu PH)
    // Nếu vi phạm: HR thay đổi theo thời gian (ví dụ hiệu quả giảm dần → HR tiến về 1 rồi vượt)
    function sCtrl(t){ return Math.exp(-H0*t); }
    function sTreat(t, hr, violate){
      if(!violate) return Math.pow(sCtrl(t), hr);
      // vi phạm: HR hiệu dụng thay đổi từ hr (đầu) tăng dần vượt 1 (cuối) → đường cắt nhau
      const hrEff = hr + (t/TMAX)*(1.8 - hr)*2;
      // tích lũy hazard biến thiên: xấp xỉ bằng H0*t*hrEff_trung bình... dùng dạng đơn giản
      return Math.exp(-H0*t*(hr + (t/TMAX)*(2.2-hr)));
    }

    function drawSurv(hr, violate){
      const W=400,H=280, mL=44,mR=16,mT=16,mB=36;
      const pw=W-mL-mR, ph=H-mT-mB;
      const x=t=>mL+(t/TMAX)*pw;
      const y=s=>mT+(1-s)*ph;
      let ctrlPts='', treatPts='';
      for(let t=0;t<=TMAX;t+=0.5){
        ctrlPts += x(t)+','+y(sCtrl(t))+' ';
        treatPts += x(t)+','+y(Math.max(0,Math.min(1,sTreat(t,hr,violate))))+' ';
      }
      const yg=[0,0.5,1].map(v=>
        '<line x1="'+mL+'" y1="'+y(v)+'" x2="'+(W-mR)+'" y2="'+y(v)+'" stroke="#E4EAEA"/>'+
        '<text x="'+(mL-6)+'" y="'+(y(v)+3)+'" font-size="9.5" fill="#51666B" text-anchor="end">'+v.toFixed(1)+'</text>'
      ).join('');
      const xg=[0,10,20].map(t=>
        '<text x="'+x(t)+'" y="'+(H-mB+16)+'" font-size="9.5" fill="#51666B" text-anchor="middle">'+t+'</text>'
      ).join('');
      $('.js-surv').innerHTML = yg+xg+
        '<polyline points="'+ctrlPts+'" fill="none" stroke="#3E5C76" stroke-width="2.5"/>'+
        '<polyline points="'+treatPts+'" fill="none" stroke="#0E8A82" stroke-width="2.5"/>'+
        '<text x="'+(mL-32)+'" y="'+(mT+ph/2)+'" font-size="10" fill="#51666B" transform="rotate(-90 '+(mL-32)+' '+(mT+ph/2)+')" text-anchor="middle">S(t)</text>'+
        '<text x="'+(mL+pw/2)+'" y="'+(H-4)+'" font-size="10" fill="#51666B" text-anchor="middle">Thời gian</text>';
    }

    function drawLogLog(hr, violate){
      const W=400,H=280, mL=44,mR=16,mT=16,mB=36;
      const pw=W-mL-mR, ph=H-mT-mB;
      // log(-log(S)) theo log(t)
      const pts=[];
      for(let t=1;t<=TMAX;t+=0.5){
        const lt=Math.log(t);
        const llc=Math.log(-Math.log(sCtrl(t))+1e-9);
        const llt=Math.log(-Math.log(Math.max(1e-6,sTreat(t,hr,violate)))+1e-9);
        pts.push({lt,llc,llt});
      }
      const lts=pts.map(p=>p.lt), lls=pts.flatMap(p=>[p.llc,p.llt]);
      const xMin=Math.min(...lts), xMax=Math.max(...lts);
      const yMin=Math.min(...lls), yMax=Math.max(...lls);
      const x=v=>mL+((v-xMin)/(xMax-xMin))*pw;
      const y=v=>mT+(1-(v-yMin)/(yMax-yMin))*ph;
      let cP='', tP='';
      pts.forEach(p=>{ cP+=x(p.lt)+','+y(p.llc)+' '; tP+=x(p.lt)+','+y(p.llt)+' '; });
      $('.js-loglog').innerHTML =
        '<polyline points="'+cP+'" fill="none" stroke="#3E5C76" stroke-width="2.5"/>'+
        '<polyline points="'+tP+'" fill="none" stroke="#0E8A82" stroke-width="2.5"/>'+
        '<text x="'+(mL+pw/2)+'" y="'+(H-4)+'" font-size="10" fill="#51666B" text-anchor="middle">log(thời gian)</text>'+
        '<text x="'+(mL-32)+'" y="'+(mT+ph/2)+'" font-size="9" fill="#51666B" transform="rotate(-90 '+(mL-32)+' '+(mT+ph/2)+')" text-anchor="middle">log(-log S)</text>';
    }

    function render(){
      const hr=parseFloat($('.js-hr').value);
      $('.js-hrOut').textContent=hr.toFixed(1).replace('.',',');
      drawSurv(hr, violate);
      drawLogLog(hr, violate);

      $('.js-hrVal').textContent=hr.toFixed(2);
      let interp;
      if(hr<1) interp='nguy cơ tức thời thấp hơn nhóm chứng (bảo vệ)';
      else if(hr>1) interp='nguy cơ tức thời cao hơn nhóm chứng';
      else interp='nguy cơ như nhau ở hai nhóm';
      $('.js-hrInterp').textContent=interp;

      $('.js-phStatus').textContent = violate ? 'Bị vi phạm' : 'Thỏa mãn';
      $('.js-phStatus').style.color = violate ? 'var(--rose)' : 'var(--teal-dark)';
      $('.js-phDesc').textContent = violate
        ? 'tỷ lệ nguy cơ thay đổi theo thời gian — HR đơn lẻ gây hiểu lầm'
        : 'tỷ lệ nguy cơ không đổi theo thời gian';

      let msg;
      if(violate){
        msg = 'Giả định tỷ lệ nguy cơ <b class="warn-text">bị vi phạm</b>: hai đường sống còn cắt/hội tụ nhau, và trên log-log plot hai đường <b class="warn-text">không còn song song</b>. '+
              'Khi đó, báo cáo một con số HR duy nhất là gây hiểu lầm — hiệu quả thật thay đổi theo thời gian (ví dụ thuốc chỉ hiệu quả giai đoạn đầu). Cần phân tích theo mốc thời gian hoặc dùng HR phụ thuộc thời gian.';
      } else if(Math.abs(hr-1)<0.05){
        msg = 'HR ≈ 1: hai nhóm gần như <b class="highlight-text">không khác biệt</b> về nguy cơ — hai đường sống còn chồng lên nhau.';
      } else {
        msg = 'HR = <b class="highlight-text">'+hr.toFixed(2)+'</b> không đổi theo thời gian: giả định PH thỏa mãn, nên một con số HR duy nhất mô tả đủ. '+
              'Trên log-log plot, hai đường <b class="highlight-text">song song</b> — đây chính là cách kiểm tra giả định bằng mắt trước khi tin vào mô hình Cox.';
      }
      $('.js-narrative').innerHTML = msg;
    }

    let violate=false;
    $$('.js-preset').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        $('.js-hr').value=btn.dataset.hr;
        violate = btn.dataset.vio==='1';
        render();
      });
    });
    $('.js-hr').addEventListener('input', ()=>{ violate=false; render(); });
    render();
  }
});
