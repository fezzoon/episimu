/* Module: Collider bias / Berkson — nhóm: bias, status: ready */

EPI_MODULES.push({
  id: 'collider-bias',
  group: 'bias',
  title: 'Collider bias: khi chọn mẫu tạo ra liên hệ giả',
  summary: 'Vì sao lọc dữ liệu theo một "biến hội tụ" có thể tạo ra mối tương quan hoàn toàn không có thật.',
  status: 'ready',
  intro: {
    plain: 'Đôi khi hai yếu tố hoàn toàn không liên quan gì đến nhau lại "bỗng dưng" có vẻ liên quan — chỉ vì ta đã vô tình lọc dữ liệu theo một yếu tố thứ ba mà cả hai cùng ảnh hưởng. Yếu tố thứ ba đó gọi là "biến hội tụ" (collider), và lỗi này gọi là collider bias hay nghịch lý Berkson.',
    why: 'Đây là một trong những cái bẫy tinh vi nhất trong nghiên cứu, vì nó không đến từ dữ liệu sai mà từ CÁCH ta chọn mẫu. Nó giải thích nhiều "phát hiện" gây tranh cãi và phản trực giác trong y học. Hiểu nó giúp bạn cảnh giác: mỗi khi mẫu nghiên cứu được lọc theo một điều kiện, hãy hỏi điều kiện đó có phải collider không.',
    example: 'Nghịch lý Berkson kinh điển: trong dân số chung, không có liên hệ giữa bệnh tiểu đường và viêm túi mật. Nhưng nếu chỉ nghiên cứu trên BỆNH NHÂN NHẬP VIỆN, hai bệnh này bỗng có vẻ liên quan nghịch — chỉ vì cả hai đều làm tăng khả năng nhập viện, nên việc lọc "chỉ người nhập viện" tạo ra liên hệ giả.',
    howto: 'Mỗi chấm là một người, với hai đặc điểm độc lập (trục ngang và dọc). Ban đầu chúng rải rác không tương quan. Bật "chỉ giữ người được nhận vào mẫu" (lọc theo collider) và xem đám mây điểm bỗng nghiêng thành một xu hướng giả.',
  },
  render(root){
    // sinh dữ liệu 2 biến độc lập, cố định seed bằng cách tạo 1 lần
    const N = 200;
    const data = [];
    // dùng bộ sinh giả ngẫu nhiên cố định để tái lập
    let seed = 12345;
    function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
    function gauss(){ // Box-Muller
      let u=rnd(), v=rnd();
      return Math.sqrt(-2*Math.log(u+1e-9))*Math.cos(2*Math.PI*v);
    }
    for(let i=0;i<N;i++){
      const x = 50 + gauss()*15;  // đặc điểm 1
      const y = 50 + gauss()*15;  // đặc điểm 2 (độc lập với x)
      data.push({x,y});
    }
    // collider S = x + y + nhiễu. "Được nhận vào mẫu" nếu S vượt ngưỡng
    // (ví dụ: nhập viện nếu tổng độ nặng đủ cao)

    root.innerHTML = `
      <div class="module-hero">
        <h2>Hai đặc điểm chẳng liên quan gì — nhưng cách chọn mẫu khiến chúng "có vẻ" liên quan</h2>
        <p>Nếu cả hai đặc điểm cùng ảnh hưởng đến việc một người có lọt vào mẫu nghiên cứu hay không, thì việc chỉ nhìn những người trong mẫu sẽ tạo ra một mối tương quan giả — dù ngoài đời chúng độc lập hoàn toàn.</p>
      </div>

      <div class="panel">
        <div class="presets">
          <button class="btn btn-primary js-toggle-filter">Chỉ giữ người "được nhận vào mẫu"</button>
          <button class="btn js-reset">Xem lại toàn bộ dân số</button>
        </div>
        <div class="field" style="margin-top:12px;">
          <label>Ngưỡng nhận vào mẫu <span class="hint">(ví dụ: độ nặng đủ cao thì nhập viện)</span></label>
          <input type="range" class="js-thresh" min="80" max="130" value="105">
          <span class="value js-threshOut">105</span>
        </div>
      </div>

      <div class="grid-two">
        <div class="panel">
          <p class="panel-eyebrow js-plotLabel">Hai đặc điểm của mỗi người</p>
          <svg class="chart js-scatter" viewBox="0 0 360 320" role="img" aria-label="Biểu đồ tán xạ collider"></svg>
        </div>
        <div class="panel">
          <p class="panel-eyebrow">Tương quan quan sát được</p>
          <div class="stat-card">
            <span class="stat-label">HỆ SỐ TƯƠNG QUAN</span>
            <span class="stat-value js-corr">—</span>
            <span class="stat-desc">gần 0 = không liên hệ; âm = liên hệ nghịch</span>
          </div>
          <div class="stat-card" style="margin-top:10px;">
            <span class="stat-label">SỐ NGƯỜI TRONG MẪU</span>
            <span class="stat-value js-nsample" style="color:var(--steel);">—</span>
            <span class="stat-desc">sau khi lọc theo collider</span>
          </div>
        </div>
      </div>

      <div class="panel panel-narrative">
        <p class="narrative js-narrative" aria-live="polite"></p>
      </div>
    `;

    const $ = sel => root.querySelector(sel);
    const $$ = sel => root.querySelectorAll(sel);

    let filtered = false;

    function getSample(){
      if(!filtered) return data;
      const thresh = parseInt($('.js-thresh').value,10);
      return data.filter(p => (p.x + p.y) >= thresh);
    }

    function correlation(pts){
      if(pts.length < 3) return 0;
      const n=pts.length;
      const mx=pts.reduce((s,p)=>s+p.x,0)/n, my=pts.reduce((s,p)=>s+p.y,0)/n;
      let sxy=0,sxx=0,syy=0;
      pts.forEach(p=>{ const dx=p.x-mx, dy=p.y-my; sxy+=dx*dy; sxx+=dx*dx; syy+=dy*dy; });
      return (sxx>0&&syy>0) ? sxy/Math.sqrt(sxx*syy) : 0;
    }

    function drawScatter(){
      const sample = getSample();
      const W=360,H=320, m=40;
      const pw=W-m-14, ph=H-m-14;
      const x = v => m + ((v-10)/80)*pw;
      const y = v => (H-m) - ((v-10)/80)*ph;
      let dots='';
      // vẽ toàn bộ mờ nếu đang lọc, sample đậm
      if(filtered){
        data.forEach(p=>{ dots += '<circle cx="'+x(p.x)+'" cy="'+y(p.y)+'" r="2.5" fill="#CBD5D5" opacity="0.4"/>'; });
      }
      sample.forEach(p=>{ dots += '<circle cx="'+x(p.x)+'" cy="'+y(p.y)+'" r="3" fill="#0E8A82" opacity="0.7"/>'; });
      // đường xu hướng của sample
      const r=correlation(sample);
      let trend='';
      if(sample.length>=3){
        const n=sample.length;
        const mx=sample.reduce((s,p)=>s+p.x,0)/n, my=sample.reduce((s,p)=>s+p.y,0)/n;
        let sxy=0,sxx=0;
        sample.forEach(p=>{ sxy+=(p.x-mx)*(p.y-my); sxx+=(p.x-mx)*(p.x-mx); });
        const slope=sxx>0?sxy/sxx:0;
        const x1=20, x2=80;
        const y1=my+slope*(x1-mx), y2=my+slope*(x2-mx);
        trend='<line x1="'+x(x1)+'" y1="'+y(y1)+'" x2="'+x(x2)+'" y2="'+y(y2)+'" stroke="#BD4257" stroke-width="2"/>';
      }
      $('.js-scatter').innerHTML =
        '<line x1="'+m+'" y1="'+(H-m)+'" x2="'+(W-14)+'" y2="'+(H-m)+'" stroke="#51666B"/>'+
        '<line x1="'+m+'" y1="'+(H-m)+'" x2="'+m+'" y2="14" stroke="#51666B"/>'+
        dots + trend +
        '<text x="'+(m+pw/2)+'" y="'+(H-6)+'" font-size="9.5" fill="#51666B" text-anchor="middle">Đặc điểm 1</text>'+
        '<text x="12" y="'+(14+ph/2)+'" font-size="9.5" fill="#51666B" text-anchor="middle" transform="rotate(-90 12 '+(14+ph/2)+')">Đặc điểm 2</text>';
    }

    function render(){
      $('.js-threshOut').textContent = $('.js-thresh').value;
      const sample = getSample();
      const r = correlation(sample);
      drawScatter();
      $('.js-corr').textContent = r.toFixed(2);
      $('.js-corr').style.color = Math.abs(r)<0.15 ? 'var(--teal-dark)' : 'var(--rose)';
      $('.js-nsample').textContent = sample.length + ' / ' + data.length;
      $('.js-plotLabel').textContent = filtered ? 'Chỉ những người trong mẫu (đã lọc)' : 'Toàn bộ dân số';
      $('.js-toggle-filter').textContent = filtered ? 'Đang lọc — bấm để xem lại toàn bộ' : 'Chỉ giữ người "được nhận vào mẫu"';

      let msg;
      if(!filtered){
        msg = 'Trong toàn bộ dân số, hai đặc điểm <b class="highlight-text">độc lập</b> — hệ số tương quan ≈ '+r.toFixed(2)+' (gần 0), đám mây điểm tròn đều không nghiêng. Đúng như thực tế: chúng chẳng liên quan gì nhau.';
      } else {
        msg = 'Sau khi chỉ giữ người "được nhận vào mẫu" (lọc theo tổng hai đặc điểm — một collider), tương quan trở thành <b class="warn-text">'+r.toFixed(2)+
              '</b> (âm). Một liên hệ nghịch <b class="warn-text">hoàn toàn giả</b> xuất hiện, chỉ do cách chọn mẫu. Đây chính là nghịch lý Berkson: điều kiện hóa trên collider mở ra một đường liên hệ không có thật.';
      }
      $('.js-narrative').innerHTML = msg;
    }

    $('.js-toggle-filter').addEventListener('click', ()=>{ filtered=true; render(); });
    $('.js-reset').addEventListener('click', ()=>{ filtered=false; render(); });
    $('.js-thresh').addEventListener('input', ()=>{ if(filtered) render(); else $('.js-threshOut').textContent=$('.js-thresh').value; });
    render();
  }
});
