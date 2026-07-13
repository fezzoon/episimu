/* Module: Nhiễu vs Biến điều biến — nhóm: bias, status: ready */

EPI_MODULES.push({
  id: 'confounding-vs-emm',
  group: 'bias',
  title: 'Nhiễu vs biến điều biến: phân tầng để phân biệt',
  summary: 'Hai hiện tượng dễ nhầm nhau — một cái cần điều chỉnh, cái kia cần báo cáo riêng từng tầng.',
  status: 'ready',
  intro: {
    plain: 'Khi phân tích dữ liệu, ta thường chia mẫu thành các "tầng" (ví dụ theo tuổi) rồi tính lại kết quả trong từng tầng. Cách này giúp phân biệt hai hiện tượng rất dễ nhầm: "nhiễu" (confounding) — một yếu tố thứ ba bóp méo mối liên hệ, và "biến điều biến" (effect modification) — mối liên hệ THẬT SỰ khác nhau giữa các nhóm.',
    why: 'Đây là một trong những phân biệt quan trọng nhất mà người mới hay lẫn lộn, vì cách xử lý hoàn toàn trái ngược. Với nhiễu: ta điều chỉnh và báo cáo MỘT con số chung đã hiệu chỉnh. Với biến điều biến: ta KHÔNG gộp lại, mà báo cáo riêng từng tầng vì tác động thật sự khác nhau. Gộp nhầm một biến điều biến sẽ che giấu thông tin quan trọng cho lâm sàng.',
    example: 'Nhiễu: thấy người uống cà phê dễ bị ung thư phổi hơn — nhưng vì người uống cà phê cũng hay hút thuốc. Chia theo hút thuốc, mối liên hệ biến mất. Biến điều biến: một loại thuốc rất hiệu quả ở người trẻ nhưng vô dụng ở người già — báo cáo "hiệu quả trung bình" sẽ đánh lừa cả hai nhóm; phải nói rõ hiệu quả khác nhau theo tuổi.',
    howto: 'Chọn hai kịch bản. Với "nhiễu": để ý RR thô khác hẳn RR từng tầng, nhưng các tầng GIỐNG nhau → điều chỉnh cho ra một con số đúng. Với "biến điều biến": các tầng KHÁC nhau rõ rệt → không nên gộp, phải báo cáo riêng.',
  },
  render(root){
    const scenarios = {
      confounding: {
        label: 'Nhiễu (Confounding)',
        // cả 2 tầng RR=2, thô=5.65
        strata: [
          { name:'Người trẻ', a:6, b:54, c:15, d:285 },
          { name:'Người già', a:120, b:80, c:15, d:35 },
        ],
      },
      emm: {
        label: 'Biến điều biến (Effect Modification)',
        // tầng A RR=3, tầng B RR=1
        strata: [
          { name:'Nhóm A', a:30, b:70, c:10, d:90 },
          { name:'Nhóm B', a:10, b:90, c:10, d:90 },
        ],
      },
    };

    root.innerHTML = `
      <div class="module-hero">
        <h2>Cùng là "một yếu tố thứ ba", nhưng nhiễu và biến điều biến cần xử lý ngược nhau</h2>
        <p>Chia dữ liệu thành các tầng là cách kinh điển để phân biệt: nếu các tầng giống nhau nhưng khác con số thô — đó là nhiễu (cần điều chỉnh). Nếu các tầng khác hẳn nhau — đó là biến điều biến (báo cáo riêng).</p>
      </div>

      <div class="panel">
        <div class="presets">
          <span class="presets-label">Kịch bản:</span>
          <button class="btn js-scenario" data-key="confounding">Nhiễu</button>
          <button class="btn js-scenario" data-key="emm">Biến điều biến</button>
        </div>
      </div>

      <div class="panel">
        <p class="panel-eyebrow">So sánh RR: gộp chung vs từng tầng</p>
        <svg class="chart js-plot" viewBox="0 0 640 260" role="img" aria-label="So sánh RR thô và theo tầng"></svg>
        <div class="chart-legend">
          <span><i class="line" style="background:var(--amber);"></i>RR thô (gộp chung)</span>
          <span><i class="line line-teal"></i>RR từng tầng</span>
        </div>
      </div>

      <div class="grid-two">
        <div class="panel">
          <p class="panel-eyebrow">Các con số</p>
          <table class="data-table" style="font-size:13px;">
            <tbody class="js-tbody"></tbody>
          </table>
        </div>
        <div class="panel">
          <p class="panel-eyebrow js-verdictLabel">Kết luận</p>
          <div class="stat-card js-verdict">
            <span class="stat-label">HIỆN TƯỢNG</span>
            <span class="stat-value js-verdictVal" style="font-size:19px;">—</span>
            <span class="stat-desc js-verdictDesc"></span>
          </div>
          <p class="narrative js-action" style="font-size:13.5px;margin-top:12px;"></p>
        </div>
      </div>

      <div class="panel panel-narrative">
        <p class="narrative js-narrative" aria-live="polite"></p>
      </div>
    `;

    const $ = sel => root.querySelector(sel);
    const $$ = sel => root.querySelectorAll(sel);

    function rrOf(s){
      const r1=s.a/(s.a+s.b), r0=s.c/(s.c+s.d);
      return r0>0 ? r1/r0 : null;
    }
    function crudeRR(strata){
      const a=strata.reduce((x,s)=>x+s.a,0), b=strata.reduce((x,s)=>x+s.b,0);
      const c=strata.reduce((x,s)=>x+s.c,0), d=strata.reduce((x,s)=>x+s.d,0);
      const r1=a/(a+b), r0=c/(c+d);
      return r0>0 ? r1/r0 : null;
    }

    function drawPlot(strata, crude){
      const W=640,H=260, mL=44,mR=16,mT=16,mB=40;
      const pw=W-mL-mR, ph=H-mT-mB;
      const rrs=strata.map(rrOf);
      const maxRR=Math.max(crude, ...rrs)+0.5;
      const y=v=>mT+(1-v/maxRR)*ph;
      // đường RR=1 (không tác động)
      const oneLine='<line x1="'+mL+'" y1="'+y(1)+'" x2="'+(W-mR)+'" y2="'+y(1)+'" stroke="#CBD5D5" stroke-dasharray="3 3"/>'+
        '<text x="'+(mL+4)+'" y="'+(y(1)-4)+'" font-size="9" fill="#51666B">RR=1</text>';
      // trục y
      const yg=[0,1,Math.round(maxRR)].map(v=>
        '<text x="'+(mL-6)+'" y="'+(y(v)+3)+'" font-size="9.5" fill="#51666B" text-anchor="end">'+v+'</text>'
      ).join('');
      // các cột: thô + từng tầng
      const items=[{label:'Thô (gộp)',rr:crude,color:'#D97D3D'}]
        .concat(strata.map((s,i)=>({label:s.name,rr:rrs[i],color:'#0E8A82'})));
      const bw=pw/items.length;
      let bars='';
      items.forEach((it,i)=>{
        const bx=mL+i*bw+bw*0.2, bwid=bw*0.6;
        const bh=(it.rr/maxRR)*ph;
        bars += '<rect x="'+bx+'" y="'+(mT+ph-bh)+'" width="'+bwid+'" height="'+bh+'" fill="'+it.color+'" opacity="0.85" rx="3"/>';
        bars += '<text x="'+(bx+bwid/2)+'" y="'+(mT+ph-bh-6)+'" font-size="11" font-weight="600" fill="'+it.color+'" text-anchor="middle">'+it.rr.toFixed(2)+'</text>';
        bars += '<text x="'+(bx+bwid/2)+'" y="'+(H-mB+16)+'" font-size="10" fill="#51666B" text-anchor="middle">'+it.label+'</text>';
      });
      $('.js-plot').innerHTML = yg + oneLine + bars;
    }

    function render(){
      const scen = scenarios[currentKey];
      const crude = crudeRR(scen.strata);
      const rrs = scen.strata.map(rrOf);
      drawPlot(scen.strata, crude);

      // bảng
      let rows='<tr><td class="rowlabel">RR thô (gộp chung)</td><td class="num" style="color:var(--amber);font-weight:600;">'+crude.toFixed(2)+'</td></tr>';
      scen.strata.forEach((s,i)=>{
        rows += '<tr><td class="rowlabel">RR — '+s.name+'</td><td class="num c-tp">'+rrs[i].toFixed(2)+'</td></tr>';
      });
      $('.js-tbody').innerHTML = rows;

      // xác định: các tầng có giống nhau không?
      const strataSimilar = Math.abs(rrs[0]-rrs[1]) < 0.3;
      const crudeDiffersFromStrata = Math.abs(crude - rrs[0]) > 0.3;

      const card=$('.js-verdict');
      if(currentKey==='confounding'){
        $('.js-verdictVal').textContent='Nhiễu (Confounding)';
        $('.js-verdictVal').style.color='var(--teal-dark)';
        card.style.background='#EAF6F5';
        $('.js-verdictDesc').textContent='RR thô khác các tầng, nhưng các tầng GIỐNG nhau';
        $('.js-action').innerHTML='<b class="highlight-text">Cách xử lý:</b> điều chỉnh cho biến gây nhiễu (ví dụ dùng RR hiệu chỉnh gộp các tầng), rồi báo cáo MỘT con số đã hiệu chỉnh ≈ '+rrs[0].toFixed(2)+'.';
      } else {
        $('.js-verdictVal').textContent='Biến điều biến';
        $('.js-verdictVal').style.color='var(--rose)';
        card.style.background='#FDECEC';
        $('.js-verdictDesc').textContent='Các tầng KHÁC nhau rõ rệt — tác động thật sự thay đổi theo nhóm';
        $('.js-action').innerHTML='<b class="warn-text">Cách xử lý:</b> KHÔNG gộp lại. Báo cáo riêng từng tầng ('+rrs[0].toFixed(2)+' vs '+rrs[1].toFixed(2)+') vì tác động thật sự khác nhau — gộp sẽ che giấu thông tin quan trọng.';
      }

      let msg;
      if(currentKey==='confounding'){
        msg = 'RR thô = <b class="warn-text">'+crude.toFixed(2)+'</b> nhưng cả hai tầng đều = <b class="highlight-text">'+rrs[0].toFixed(2)+
              '</b>. Con số thô bị <b class="warn-text">phóng đại</b> vì yếu tố phân tầng liên quan đến cả phơi nhiễm lẫn bệnh. Sau khi tách tầng, thấy tác động thật chỉ bằng '+rrs[0].toFixed(2)+' — đây là dấu hiệu điển hình của nhiễu.';
      } else {
        msg = 'Hai tầng cho RR rất khác nhau (<b class="highlight-text">'+rrs[0].toFixed(2)+'</b> vs <b class="highlight-text">'+rrs[1].toFixed(2)+
              '</b>). Đây KHÔNG phải nhiễu mà là biến điều biến: can thiệp thật sự có tác dụng khác nhau giữa hai nhóm. Con số thô '+crude.toFixed(2)+' là "trung bình" gây hiểu lầm — không đại diện đúng cho nhóm nào.';
      }
      $('.js-narrative').innerHTML = msg;
    }

    let currentKey='confounding';
    $$('.js-scenario').forEach(btn=>{
      btn.addEventListener('click', ()=>{ currentKey=btn.dataset.key; render(); });
    });
    render();
  }
});
