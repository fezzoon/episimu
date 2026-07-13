/* Module: Hồi quy về trung bình — nhóm: bias, status: ready */

EPI_MODULES.push({
  id: 'regression-to-mean',
  group: 'bias',
  title: 'Hồi quy về trung bình: "cải thiện" giả tạo',
  summary: 'Vì sao chọn nhóm có giá trị cực đoan rồi đo lại luôn thấy "cải thiện" — kể cả khi can thiệp vô dụng.',
  status: 'ready',
  intro: {
    plain: 'Khi bạn chọn một nhóm người vì họ có giá trị cực đoan (ví dụ huyết áp rất cao) rồi đo lại sau đó, giá trị trung bình của nhóm sẽ tự động dịch về gần mức trung bình chung — kể cả khi không làm gì cả. Hiện tượng thống kê này gọi là "hồi quy về trung bình", và nó dễ bị nhầm là tác dụng của can thiệp.',
    why: 'Đây là cái bẫy khiến vô số can thiệp vô dụng trông có vẻ hiệu quả. Bất cứ khi nào ta tuyển người vào nghiên cứu VÌ họ có giá trị cao (hay thấp) bất thường, rồi thấy họ "cải thiện", một phần hoặc toàn bộ cải thiện đó có thể chỉ là hồi quy về trung bình. Không có nhóm chứng, ta không thể tách phần này ra khỏi tác dụng thật.',
    example: 'Chọn 100 học sinh có điểm thi thấp nhất cho học phụ đạo. Lần thi sau điểm họ tăng lên — nhưng một phần lớn là vì lần đầu họ "xui" (đề khó phần họ yếu, mệt...), lần sau về mức thực của họ. Nếu không so với nhóm điểm thấp KHÔNG học phụ đạo, ta sẽ gán nhầm toàn bộ tiến bộ cho lớp phụ đạo.',
    howto: 'Mỗi người có một "giá trị thật" cố định, nhưng mỗi lần đo có thêm nhiễu ngẫu nhiên. Chọn nhóm cực đoan (giá trị đo lần 1 cao nhất) và xem giá trị lần 2 của họ tự dịch về trung bình — dù không hề có can thiệp nào. Bật nhóm chứng để thấy cách tách phần "giả" này ra.',
  },
  render(root){
    const N = 120;
    let seed = 987;
    function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
    function gauss(){ let u=rnd(),v=rnd(); return Math.sqrt(-2*Math.log(u+1e-9))*Math.cos(2*Math.PI*v); }
    // mỗi người: giá trị thật cố định; 2 lần đo = thật + nhiễu độc lập
    const people = [];
    for(let i=0;i<N;i++){
      const truth = 50 + gauss()*10;
      people.push({ truth, m1: truth + gauss()*8, m2: truth + gauss()*8 });
    }

    root.innerHTML = `
      <div class="module-hero">
        <h2>Chọn nhóm "tệ nhất" rồi đo lại — họ luôn "tiến bộ", kể cả khi bạn chẳng làm gì</h2>
        <p>Khi tuyển người vào nghiên cứu vì giá trị cực đoan của họ, lần đo sau sẽ tự dịch về trung bình do nhiễu ngẫu nhiên. Nếu không có nhóm chứng, phần "cải thiện" này dễ bị gán nhầm cho can thiệp.</p>
      </div>

      <div class="panel">
        <div class="presets">
          <span class="presets-label">Chọn nhóm để "can thiệp":</span>
          <button class="btn js-select" data-key="high">Nhóm cao nhất</button>
          <button class="btn js-select" data-key="low">Nhóm thấp nhất</button>
          <button class="btn js-select" data-key="all">Toàn bộ</button>
        </div>
      </div>

      <div class="panel">
        <p class="panel-eyebrow">Giá trị lần đo 1 → lần đo 2 (KHÔNG có can thiệp thật)</p>
        <svg class="chart js-plot" viewBox="0 0 640 300" role="img" aria-label="Hồi quy về trung bình"></svg>
        <div class="chart-legend">
          <span><i class="line line-steel"></i>lần đo 1</span>
          <span><i class="line line-teal"></i>lần đo 2</span>
        </div>
      </div>

      <div class="grid-two">
        <div class="panel">
          <p class="panel-eyebrow">Nhóm được chọn</p>
          <div class="stat-cards" style="flex-direction:column;">
            <div class="stat-card">
              <span class="stat-label">TRUNG BÌNH LẦN 1</span>
              <span class="stat-value js-mean1" style="color:var(--steel);">—</span>
            </div>
            <div class="stat-card">
              <span class="stat-label">TRUNG BÌNH LẦN 2</span>
              <span class="stat-value c-tp js-mean2">—</span>
            </div>
            <div class="stat-card">
              <span class="stat-label">"CẢI THIỆN" BIỂU KIẾN</span>
              <span class="stat-value js-change" style="color:var(--amber);">—</span>
              <span class="stat-desc">dù không hề có can thiệp!</span>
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

    function getGroup(){
      const sorted=[...people].sort((a,b)=>b.m1-a.m1);
      const k=Math.round(N*0.25);
      if(currentKey==='high') return sorted.slice(0,k);
      if(currentKey==='low') return sorted.slice(-k);
      return people;
    }
    function mean(arr,key){ return arr.reduce((s,p)=>s+p[key],0)/arr.length; }

    function drawPlot(group){
      const W=640,H=300, mL=44,mR=16,mT=20,mB=40;
      const pw=W-mL-mR, ph=H-mT-mB;
      const yMin=20,yMax=80;
      const x1=mL+pw*0.3, x2=mL+pw*0.7;
      const y=v=>mT+(1-(v-yMin)/(yMax-yMin))*ph;
      // đường trung bình chung
      const grandMean=mean(people,'truth');
      let lines='';
      group.forEach(p=>{
        lines += '<line x1="'+x1+'" y1="'+y(p.m1)+'" x2="'+x2+'" y2="'+y(p.m2)+'" stroke="#0E8A82" stroke-width="1" opacity="0.25"/>';
        lines += '<circle cx="'+x1+'" cy="'+y(p.m1)+'" r="2.5" fill="#3E5C76" opacity="0.6"/>';
        lines += '<circle cx="'+x2+'" cy="'+y(p.m2)+'" r="2.5" fill="#0E8A82" opacity="0.6"/>';
      });
      // trung bình nhóm
      const m1=mean(group,'m1'), m2=mean(group,'m2');
      lines += '<line x1="'+(x1-30)+'" y1="'+y(m1)+'" x2="'+(x1+30)+'" y2="'+y(m1)+'" stroke="#3E5C76" stroke-width="3"/>';
      lines += '<line x1="'+(x2-30)+'" y1="'+y(m2)+'" x2="'+(x2+30)+'" y2="'+y(m2)+'" stroke="#0E8A82" stroke-width="3"/>';
      // đường grand mean
      lines += '<line x1="'+mL+'" y1="'+y(grandMean)+'" x2="'+(W-mR)+'" y2="'+y(grandMean)+'" stroke="#D97D3D" stroke-width="1.5" stroke-dasharray="4 3"/>';
      lines += '<text x="'+(W-mR)+'" y="'+(y(grandMean)-4)+'" font-size="9.5" fill="#9A5215" text-anchor="end">trung bình chung</text>';
      $('.js-plot').innerHTML = lines +
        '<text x="'+x1+'" y="'+(H-mB+18)+'" font-size="11" fill="#51666B" text-anchor="middle">Lần đo 1</text>'+
        '<text x="'+x2+'" y="'+(H-mB+18)+'" font-size="11" fill="#51666B" text-anchor="middle">Lần đo 2</text>';
    }

    function render(){
      const group=getGroup();
      drawPlot(group);
      const m1=mean(group,'m1'), m2=mean(group,'m2');
      const change=m2-m1;
      $('.js-mean1').textContent=m1.toFixed(1);
      $('.js-mean2').textContent=m2.toFixed(1);
      $('.js-change').textContent=(change>0?'+':'')+change.toFixed(1);

      let explain, narr;
      if(currentKey==='all'){
        explain='Với toàn bộ mẫu, không chọn theo giá trị cực đoan, nên trung bình gần như <b class="highlight-text">không đổi</b> giữa hai lần đo. Không có hồi quy về trung bình vì không có sự chọn lọc.';
        narr='Khi không tuyển theo giá trị cực đoan, hai lần đo cho trung bình xấp xỉ nhau — đây là tình huống đối chứng cho thấy hiện tượng chỉ xuất hiện khi ta CHỌN nhóm cực đoan.';
      } else if(currentKey==='high'){
        explain='Nhóm được chọn vì đo lần 1 <b class="highlight-text">cao nhất</b> — một phần do giá trị thật cao, một phần do "may mắn" nhiễu dương. Lần 2, phần nhiễu may mắn đó không lặp lại, nên trung bình <b class="warn-text">tụt về gần trung bình chung</b>.';
        narr='Nhóm cao nhất "cải thiện" (giảm) <b class="warn-text">'+Math.abs(change).toFixed(1)+' điểm</b> mà KHÔNG hề có can thiệp nào. Nếu đây là thử nghiệm thuốc hạ huyết áp chọn người huyết áp cao nhất, ta sẽ tưởng thuốc hiệu quả — trong khi phần lớn chỉ là hồi quy về trung bình. Cần nhóm chứng để tách phần thật.';
      } else {
        explain='Nhóm được chọn vì đo lần 1 <b class="highlight-text">thấp nhất</b> — một phần do giá trị thật thấp, một phần do nhiễu âm. Lần 2, trung bình <b class="warn-text">nhích lên gần trung bình chung</b>.';
        narr='Nhóm thấp nhất "tăng" <b class="warn-text">'+change.toFixed(1)+' điểm</b> dù không can thiệp. Trong nghiên cứu giáo dục chọn học sinh yếu nhất, phần lớn "tiến bộ" này có thể là hồi quy về trung bình chứ không phải nhờ chương trình.';
      }
      $('.js-explain').innerHTML=explain;
      $('.js-narrative').innerHTML=narr;
    }

    let currentKey='high';
    $$('.js-select').forEach(btn=>{
      btn.addEventListener('click', ()=>{ currentKey=btn.dataset.key; render(); });
    });
    render();
  }
});
