/* Module: Đường cong dịch — nhóm: outbreak, status: ready */

EPI_MODULES.push({
  id: 'epidemic-curve',
  group: 'outbreak',
  title: 'Đường cong dịch: đọc hình để tìm nguồn',
  summary: 'Ba dạng đường cong dịch tiết lộ cách một đợt bùng phát lây lan như thế nào.',
  status: 'ready',
  intro: {
    plain: 'Khi một đợt bùng phát bệnh xảy ra, nhà dịch tễ vẽ một biểu đồ cột đơn giản: mỗi cột là số ca bệnh mới theo ngày. Hình dạng của biểu đồ này — gọi là "đường cong dịch" — tiết lộ rất nhiều về việc dịch bắt nguồn từ đâu và lây lan ra sao.',
    why: 'Chỉ bằng cách nhìn hình dạng đường cong, điều tra viên có thể đoán được kiểu nguồn lây: mọi người cùng nhiễm từ một nguồn chung một lần (như thực phẩm nhiễm khuẩn tại một bữa tiệc), hay bệnh lây từ người sang người thành nhiều đợt. Điều này định hướng ngay cho việc truy tìm nguyên nhân và cách chặn dịch.',
    example: 'Nếu 50 người cùng ăn tiệc cưới rồi ngộ độc, các ca sẽ dồn lại trong một khoảng ngắn rồi tắt — một "đỉnh" duy nhất. Còn nếu là bệnh lây qua tiếp xúc như sởi, đường cong sẽ có nhiều đợt sóng cách nhau đều đặn, mỗi sóng là một "thế hệ" người bị lây tiếp.',
    howto: 'Chọn một trong ba kịch bản nguồn lây và quan sát hình dạng đường cong đặc trưng của nó. Thử đoán: nếu chỉ nhìn hình này trong một cuộc điều tra thật, bạn sẽ nghĩ dịch bắt nguồn từ đâu?',
  },
  render(root){
    // Dữ liệu ca bệnh theo ngày cho 3 kịch bản (cố định để đối chiếu)
    const scenarios = {
      point: {
        label: 'Nguồn điểm (point source)',
        desc: 'Mọi người phơi nhiễm cùng một nguồn trong một khoảng rất ngắn. Các ca xuất hiện dồn dập rồi tắt nhanh — một đỉnh duy nhất, dốc lên nhanh và thoải xuống.',
        clue: 'Gợi ý điều tra: tìm một sự kiện/nguồn chung mà mọi người cùng tiếp xúc quanh một thời điểm (bữa ăn, nguồn nước).',
        data: [0,1,3,8,14,10,6,3,1,0,0,0,0,0,0,0,0,0],
      },
      continuous: {
        label: 'Nguồn chung kéo dài (continuous)',
        desc: 'Nguồn lây tồn tại liên tục trong nhiều ngày (ví dụ nguồn nước nhiễm khuẩn chưa được xử lý). Các ca duy trì ở mức cao trong một khoảng dài rồi mới giảm khi nguồn được loại bỏ.',
        clue: 'Gợi ý điều tra: tìm một nguồn phơi nhiễm dai dẳng chưa bị chặn; đường cong tụt xuống khi nguồn được xử lý.',
        data: [0,1,3,6,8,9,9,8,9,8,7,4,2,1,0,0,0,0],
      },
      propagated: {
        label: 'Lây truyền từ người sang người (propagated)',
        desc: 'Bệnh lây trực tiếp giữa người với người. Đường cong có nhiều đợt sóng liên tiếp, mỗi sóng cao hơn hoặc cách nhau bởi khoảng thời gian ủ bệnh — mỗi sóng là một "thế hệ" ca mới.',
        clue: 'Gợi ý điều tra: khoảng cách giữa các đỉnh xấp xỉ thời gian ủ bệnh; cần chặn chuỗi lây (cách ly, tiêm chủng).',
        data: [0,1,2,4,2,1,3,6,4,2,5,9,6,3,2,4,2,1],
      },
    };

    root.innerHTML = `
      <div class="module-hero">
        <h2>Chỉ nhìn hình dạng đường cong dịch, bạn có đoán được nó bắt nguồn từ đâu?</h2>
        <p>Số ca bệnh mới theo ngày vẽ nên một hình dạng đặc trưng. Ba kiểu nguồn lây tạo ra ba hình khác nhau — và nhận ra hình dạng chính là bước đầu tiên của mọi cuộc điều tra dịch.</p>
      </div>

      <div class="panel">
        <div class="presets">
          <span class="presets-label">Kiểu nguồn lây:</span>
          <button class="btn js-scenario" data-key="point">Nguồn điểm</button>
          <button class="btn js-scenario" data-key="continuous">Nguồn kéo dài</button>
          <button class="btn js-scenario" data-key="propagated">Lây người-người</button>
        </div>
      </div>

      <div class="panel">
        <p class="panel-eyebrow js-scenLabel">Đường cong dịch</p>
        <svg class="chart js-curve" viewBox="0 0 640 300" role="img" aria-label="Đường cong dịch"></svg>
        <p style="font-size:12px;color:var(--ink-soft);margin:8px 0 0;">Mỗi cột = số ca bệnh khởi phát trong ngày đó.</p>
      </div>

      <div class="grid-two">
        <div class="panel">
          <p class="panel-eyebrow">Hình dạng này cho biết điều gì</p>
          <p class="narrative js-desc" style="font-size:14px;margin:0;"></p>
        </div>
        <div class="panel">
          <p class="panel-eyebrow">Hướng điều tra</p>
          <p class="narrative js-clue" style="font-size:14px;margin:0;"></p>
          <div class="stat-cards" style="margin-top:14px;">
            <div class="stat-card">
              <span class="stat-label">TỔNG SỐ CA</span>
              <span class="stat-value c-tp js-total">—</span>
              <span class="stat-desc">trong toàn đợt bùng phát</span>
            </div>
            <div class="stat-card">
              <span class="stat-label">ĐỈNH DỊCH</span>
              <span class="stat-value js-peak" style="color:var(--rose);">—</span>
              <span class="stat-desc">ngày có nhiều ca nhất</span>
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

    function drawCurve(data){
      const W=640,H=300, mL=44,mR=16,mT=16,mB=40;
      const pw=W-mL-mR, ph=H-mT-mB;
      const maxC = Math.max(...data);
      const barW = pw/data.length;
      const y = c => mT + (1 - c/maxC)*ph;
      let bars='';
      data.forEach((c,i)=>{
        const bx = mL + i*barW + 2;
        const bh = (c/maxC)*ph;
        if(c>0) bars += '<rect x="'+bx+'" y="'+(mT+ph-bh)+'" width="'+(barW-4)+'" height="'+bh+'" fill="#0E8A82" opacity="0.85" rx="2"/>';
      });
      // trục y
      const yticks=[0, Math.ceil(maxC/2), maxC];
      const yg=yticks.map(c=>
        '<line x1="'+mL+'" y1="'+y(c)+'" x2="'+(W-mR)+'" y2="'+y(c)+'" stroke="#E4EAEA"/>'+
        '<text x="'+(mL-6)+'" y="'+(y(c)+3)+'" font-size="10" fill="#51666B" text-anchor="end">'+c+'</text>'
      ).join('');
      // trục x mỗi 3 ngày
      let xg='';
      for(let i=0;i<data.length;i+=3){
        const bx = mL + i*barW + barW/2;
        xg += '<text x="'+bx+'" y="'+(H-mB+16)+'" font-size="10" fill="#51666B" text-anchor="middle">'+i+'</text>';
      }
      $('.js-curve').innerHTML = yg + bars + xg +
        '<text x="'+(mL-34)+'" y="'+(mT+ph/2)+'" font-size="10" fill="#51666B" transform="rotate(-90 '+(mL-34)+' '+(mT+ph/2)+')" text-anchor="middle">số ca mới</text>'+
        '<text x="'+(mL+pw/2)+'" y="'+(H-6)+'" font-size="10" fill="#51666B" text-anchor="middle">Ngày kể từ khi dịch bắt đầu</text>';
    }

    function render(){
      const scen = scenarios[currentKey];
      $('.js-scenLabel').textContent = scen.label;
      $('.js-desc').innerHTML = scen.desc;
      $('.js-clue').innerHTML = scen.clue;
      drawCurve(scen.data);

      const total = scen.data.reduce((a,b)=>a+b,0);
      const peakDay = scen.data.indexOf(Math.max(...scen.data));
      $('.js-total').textContent = total;
      $('.js-peak').textContent = 'ngày '+peakDay;

      let msg;
      if(currentKey==='point'){
        msg = 'Đường cong dốc lên nhanh, một đỉnh duy nhất rồi tắt: dấu hiệu điển hình của <b class="highlight-text">nguồn điểm</b>. Vì mọi người phơi nhiễm gần như cùng lúc, các ca dồn vào một khoảng ngắn bằng đúng thời gian ủ bệnh.';
      } else if(currentKey==='continuous'){
        msg = 'Đường cong lên rồi giữ ở mức cao trong nhiều ngày (bình nguyên) trước khi giảm: dấu hiệu <b class="highlight-text">nguồn chung kéo dài</b>. Ca mới tiếp tục xuất hiện chừng nào nguồn còn tồn tại — giảm mạnh khi nguồn bị loại bỏ.';
      } else {
        msg = 'Nhiều đợt sóng liên tiếp cách nhau khá đều: dấu hiệu <b class="highlight-text">lây từ người sang người</b>. Mỗi sóng là một "thế hệ" ca mới, khoảng cách giữa các đỉnh xấp xỉ thời gian ủ bệnh — chặn chuỗi lây (cách ly, tiêm chủng) mới dập được dịch.';
      }
      $('.js-narrative').innerHTML = msg;
    }

    let currentKey = 'point';
    $$('.js-scenario').forEach(btn=>{
      btn.addEventListener('click', ()=>{ currentKey = btn.dataset.key; render(); });
    });
    render();
  }
});
