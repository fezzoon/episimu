/* Module: Dữ liệu đa cấp — nhóm: survival, status: ready */

EPI_MODULES.push({
  id: 'multilevel-data',
  group: 'survival',
  title: 'Dữ liệu đa cấp: khi các quan sát không độc lập',
  summary: 'Vì sao bỏ qua cấu trúc phân cụm làm sai lệch sai số chuẩn và dẫn đến kết luận quá tự tin.',
  status: 'ready',
  intro: {
    plain: 'Nhiều dữ liệu y tế có cấu trúc "phân cấp" hay "phân cụm": bệnh nhân nằm trong các bệnh viện, học sinh trong các trường, đo lường lặp lại trên cùng một người. Những quan sát trong cùng một cụm thường giống nhau hơn so với giữa các cụm — nên chúng KHÔNG độc lập với nhau như thống kê cơ bản giả định.',
    why: 'Bỏ qua cấu trúc này là một lỗi phổ biến với hậu quả nghiêm trọng: sai số chuẩn bị ước lượng quá nhỏ, khoảng tin cậy quá hẹp, và ta kết luận "có ý nghĩa thống kê" trong khi thực ra không đủ bằng chứng. Mô hình đa cấp (multilevel/mixed models) xử lý đúng cấu trúc này. Đây là kỹ năng cốt lõi cho nghiên cứu cộng đồng, nơi dữ liệu gần như luôn phân cụm.',
    example: 'Khảo sát 500 bệnh nhân từ 10 bệnh viện. Bệnh nhân cùng một bệnh viện chia sẻ cùng bác sĩ, quy trình, thiết bị — nên giống nhau hơn. Nếu coi 500 người là 500 quan sát độc lập, ta "phóng đại" lượng thông tin thực có (thực chất gần với 10 cụm hơn). Kết quả: tin tưởng thái quá vào một khác biệt có thể chỉ là ngẫu nhiên.',
    howto: 'Kéo thanh "mức độ giống nhau trong cụm" (ICC) và xem dữ liệu phân cụm rõ dần. Quan sát cách sai số chuẩn "thật" (có tính đến phân cụm) lớn hơn sai số chuẩn "ngây thơ" (giả định độc lập) ra sao — và vì sao điều đó làm khoảng tin cậy rộng ra một cách đúng đắn.',
  },
  render(root){
    root.innerHTML = `
      <div class="module-hero">
        <h2>500 bệnh nhân từ 10 bệnh viện không phải là 500 mẩu thông tin độc lập</h2>
        <p>Khi dữ liệu phân cụm, các quan sát trong cùng cụm giống nhau hơn — nên lượng thông tin thực ít hơn ta tưởng. Bỏ qua điều này khiến sai số chuẩn quá nhỏ và kết luận quá tự tin.</p>
      </div>

      <div class="panel">
        <div class="field">
          <label>Mức độ giống nhau trong cụm (ICC) <span class="hint">(0 = độc lập hoàn toàn; cao = phân cụm mạnh)</span></label>
          <input type="range" class="js-icc" min="0" max="80" value="30">
          <span class="value js-iccOut">0,30</span>
        </div>
        <div class="presets">
          <button class="btn js-preset" data-icc="0">Không phân cụm (ICC=0)</button>
          <button class="btn js-preset" data-icc="30">Phân cụm vừa</button>
          <button class="btn js-preset" data-icc="70">Phân cụm mạnh</button>
        </div>
      </div>

      <div class="grid-two">
        <div class="panel">
          <p class="panel-eyebrow">Dữ liệu theo cụm (mỗi màu = một bệnh viện)</p>
          <svg class="chart js-scatter" viewBox="0 0 400 280" role="img" aria-label="Dữ liệu phân cụm"></svg>
          <p style="font-size:12px;color:var(--ink-soft);margin:8px 0 0;">ICC càng cao, các điểm cùng cụm càng dồn lại gần nhau (giống nhau hơn).</p>
        </div>
        <div class="panel">
          <p class="panel-eyebrow">Hệ quả lên suy luận</p>
          <div class="stat-cards" style="flex-direction:column;">
            <div class="stat-card">
              <span class="stat-label">CỠ MẪU HIỆU DỤNG</span>
              <span class="stat-value c-tp js-neff">—</span>
              <span class="stat-desc">lượng thông tin thực (thay vì 500)</span>
            </div>
            <div class="stat-card">
              <span class="stat-label">SAI SỐ CHUẨN NGÂY THƠ</span>
              <span class="stat-value js-seNaive" style="color:var(--steel);">—</span>
              <span class="stat-desc">giả định độc lập (quá nhỏ)</span>
            </div>
            <div class="stat-card">
              <span class="stat-label">SAI SỐ CHUẨN ĐÚNG</span>
              <span class="stat-value js-seTrue" style="color:var(--amber);">—</span>
              <span class="stat-desc">có tính phân cụm (lớn hơn)</span>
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

    const N_CLUSTERS = 10;
    const PER_CLUSTER = 50;
    const N = N_CLUSTERS * PER_CLUSTER;
    let seed = 555;
    function rnd(){ seed=(seed*1103515245+12345)&0x7fffffff; return seed/0x7fffffff; }
    function gauss(){ let u=rnd(),v=rnd(); return Math.sqrt(-2*Math.log(u+1e-9))*Math.cos(2*Math.PI*v); }
    // hiệu ứng cụm cố định
    const clusterEffects = [];
    for(let c=0;c<N_CLUSTERS;c++) clusterEffects.push(gauss());
    // nhiễu cá nhân cố định
    const indivNoise = [];
    for(let i=0;i<N;i++) indivNoise.push(gauss());

    const palette=['#0E8A82','#BD4257','#3E5C76','#D97D3D','#6B7B3A','#8A5AA8','#0B6D67','#B0813C','#4A6D8C','#A0446A'];

    function drawScatter(icc){
      const W=400,H=280, mL=30,mR=14,mT=16,mB=30;
      const pw=W-mL-mR, ph=H-mT-mB;
      const x=c=>mL+((c+0.5)/N_CLUSTERS)*pw;
      const yMin=20,yMax=80;
      const y=v=>mT+(1-(v-yMin)/(yMax-yMin))*ph;
      // giá trị = 50 + sqrt(icc)*clusterEffect*scale + sqrt(1-icc)*indivNoise*scale
      const scale=15;
      let dots='';
      let idx=0;
      const DRAW_PER_CLUSTER = 15; // chỉ vẽ mẫu con cho gọn, tính toán vẫn trên N đầy đủ
      for(let c=0;c<N_CLUSTERS;c++){
        for(let j=0;j<PER_CLUSTER;j++){
          if(j<DRAW_PER_CLUSTER){
            const val = 50 + Math.sqrt(icc)*clusterEffects[c]*scale + Math.sqrt(1-icc)*indivNoise[idx]*scale;
            const jitter=(rnd()-0.5)*(pw/N_CLUSTERS)*0.6;
            dots += '<circle cx="'+(x(c)+jitter)+'" cy="'+y(val)+'" r="3" fill="'+palette[c]+'" opacity="0.7"/>';
          }
          idx++;
        }
      }
      $('.js-scatter').innerHTML = dots +
        '<line x1="'+mL+'" y1="'+(H-mB)+'" x2="'+(W-mR)+'" y2="'+(H-mB)+'" stroke="#51666B"/>'+
        '<text x="'+(mL+pw/2)+'" y="'+(H-4)+'" font-size="10" fill="#51666B" text-anchor="middle">10 bệnh viện (cụm)</text>';
    }

    function render(){
      const icc=parseInt($('.js-icc').value,10)/100;
      // cần reset seed cho jitter ổn định mỗi lần vẽ
      seed=555;
      for(let i=0;i<N_CLUSTERS+N;i++) rnd(); // bỏ qua các số đã dùng cho effects/noise ban đầu
      $('.js-iccOut').textContent=icc.toFixed(2).replace('.',',');
      drawScatter(icc);

      // design effect = 1 + (m-1)*ICC, với m = số quan sát mỗi cụm
      const deff = 1 + (PER_CLUSTER-1)*icc;
      const nEff = N/deff;
      // SE tỉ lệ 1/sqrt(n)
      const seNaive = 1/Math.sqrt(N);
      const seTrue = 1/Math.sqrt(nEff);
      $('.js-neff').textContent = Math.round(nEff) + ' / ' + N;
      $('.js-seNaive').textContent = seNaive.toFixed(3);
      $('.js-seTrue').textContent = seTrue.toFixed(3);

      let msg;
      if(icc===0){
        msg = 'ICC = 0: không có phân cụm, các quan sát <b class="highlight-text">độc lập</b>. Cỡ mẫu hiệu dụng = cỡ mẫu thật (500), và hai sai số chuẩn bằng nhau. Đây là trường hợp thống kê cơ bản dùng được.';
      } else {
        const ratio=(seTrue/seNaive).toFixed(2);
        msg = 'Với ICC = <b class="warn-text">'+icc.toFixed(2)+'</b>, 500 quan sát chỉ đáng giá như <b class="highlight-text">'+Math.round(nEff)+
          '</b> quan sát độc lập (do phân cụm). Sai số chuẩn đúng lớn hơn <b class="warn-text">'+ratio+' lần</b> so với giả định độc lập. '+
          'Nếu bỏ qua điều này, khoảng tin cậy quá hẹp và ta dễ kết luận "có ý nghĩa" một cách sai lầm. Mô hình đa cấp (mixed model) xử lý đúng cấu trúc này.';
      }
      $('.js-narrative').innerHTML = msg;
    }

    $$('.js-preset').forEach(btn=>{
      btn.addEventListener('click', ()=>{ $('.js-icc').value=btn.dataset.icc; render(); });
    });
    $('.js-icc').addEventListener('input', render);
    render();
  }
});
