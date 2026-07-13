/* Module: Hướng suy luận của các thiết kế nghiên cứu — nhóm: design, status: ready */

EPI_MODULES.push({
  id: 'study-design-direction',
  group: 'design',
  title: 'Cohort, bệnh–chứng, cắt ngang: khác nhau ở đâu?',
  summary: 'Ba thiết kế quan sát cơ bản khác nhau ở điểm xuất phát và hướng suy luận.',
  status: 'ready',
  intro: {
    plain: 'Để nghiên cứu xem một yếu tố có liên quan đến bệnh không, nhà dịch tễ có nhiều "kiểu thiết kế" khác nhau. Ba kiểu quan sát cơ bản nhất là: nghiên cứu thuần tập (cohort), bệnh–chứng (case-control), và cắt ngang (cross-sectional). Chúng khác nhau chủ yếu ở chỗ: bắt đầu từ đâu và nhìn theo hướng nào.',
    why: 'Chọn sai thiết kế có thể khiến nghiên cứu không trả lời được câu hỏi, tốn kém, hoặc cho kết quả sai lệch. Người mới thường lẫn lộn ba loại này. Hiểu điểm xuất phát của mỗi thiết kế giúp bạn đọc một bài báo và biết ngay nó có thể (và không thể) kết luận điều gì — ví dụ thiết kế cắt ngang không cho biết cái gì có trước, nên khó nói về nhân quả.',
    example: 'Muốn biết hút thuốc có gây ung thư phổi không: (1) Cohort: chọn người hút và không hút, theo dõi nhiều năm xem ai mắc bệnh — bắt đầu từ PHƠI NHIỄM, nhìn về tương lai. (2) Bệnh–chứng: chọn người đã mắc ung thư và người không, hỏi ngược lại xem trước đây ai hút — bắt đầu từ BỆNH, nhìn về quá khứ. (3) Cắt ngang: tại một thời điểm, đo cùng lúc ai đang hút và ai đang bệnh — chỉ chụp một tấm ảnh.',
    howto: 'Chọn một trong ba thiết kế và xem sơ đồ minh họa hướng suy luận của nó — điểm bắt đầu, hướng mũi tên thời gian, và loại thước đo mà thiết kế đó cho phép tính. Chú ý thiết kế nào phù hợp cho bệnh hiếm, bệnh phổ biến, hay khi cần kết quả nhanh.',
  },
  render(root){
    const designs = {
      cohort: {
        label: 'Nghiên cứu thuần tập (Cohort)',
        start: 'Bắt đầu từ PHƠI NHIỄM',
        direction: 'forward',
        measure: 'Tính được nguy cơ và nguy cơ tương đối (RR) trực tiếp.',
        pros: 'Xác định được trình tự thời gian (phơi nhiễm trước bệnh) → mạnh cho suy luận nhân quả. Đo được tỷ lệ mới mắc.',
        cons: 'Tốn thời gian và chi phí; không hiệu quả với bệnh hiếm (phải theo dõi rất nhiều người mới có ít ca).',
        good: 'Phù hợp khi phơi nhiễm hiếm, hoặc cần nghiên cứu nhiều kết cục từ một phơi nhiễm.',
      },
      casecontrol: {
        label: 'Nghiên cứu bệnh–chứng (Case-control)',
        start: 'Bắt đầu từ BỆNH (kết cục)',
        direction: 'backward',
        measure: 'Tính được tỷ số chênh (OR); ước lượng RR khi bệnh hiếm.',
        pros: 'Nhanh, rẻ, hiệu quả cho bệnh HIẾM (chọn sẵn ca bệnh thay vì chờ chúng xuất hiện).',
        cons: 'Dễ mắc sai số nhớ lại (recall bias); khó xác định chắc chắn cái gì có trước; không tính được tỷ lệ mới mắc.',
        good: 'Phù hợp khi bệnh hiếm, hoặc cần kết quả nhanh với chi phí thấp.',
      },
      crosssectional: {
        label: 'Nghiên cứu cắt ngang (Cross-sectional)',
        start: 'Đo ĐỒNG THỜI phơi nhiễm và bệnh',
        direction: 'snapshot',
        measure: 'Tính được tỷ lệ hiện mắc (prevalence); OR hiện mắc.',
        pros: 'Nhanh nhất, rẻ nhất; tốt để mô tả gánh nặng bệnh tật và lập kế hoạch y tế.',
        cons: 'KHÔNG biết cái gì có trước → rất khó kết luận nhân quả (bài toán "con gà hay quả trứng").',
        good: 'Phù hợp để khảo sát nhanh tình hình sức khỏe cộng đồng tại một thời điểm.',
      },
    };

    root.innerHTML = `
      <div class="module-hero">
        <h2>Cùng một câu hỏi "yếu tố này có gây bệnh không" — ba thiết kế trả lời theo ba cách</h2>
        <p>Điều phân biệt các thiết kế quan sát không phải độ khó, mà là <strong>điểm xuất phát</strong> và <strong>hướng nhìn</strong>. Hiểu điều này giúp bạn biết mỗi thiết kế trả lời được gì và không trả lời được gì.</p>
      </div>

      <div class="panel">
        <div class="presets">
          <span class="presets-label">Thiết kế:</span>
          <button class="btn js-design" data-key="cohort">Thuần tập</button>
          <button class="btn js-design" data-key="casecontrol">Bệnh–chứng</button>
          <button class="btn js-design" data-key="crosssectional">Cắt ngang</button>
        </div>
      </div>

      <div class="panel">
        <p class="panel-eyebrow js-label">Sơ đồ hướng suy luận</p>
        <svg class="chart js-diagram" viewBox="0 0 640 240" role="img" aria-label="Sơ đồ thiết kế nghiên cứu"></svg>
      </div>

      <div class="grid-two">
        <div class="panel">
          <p class="panel-eyebrow">Điểm mạnh</p>
          <p class="narrative js-pros" style="font-size:14px;margin:0 0 16px;color:var(--teal-dark);"></p>
          <p class="panel-eyebrow">Điểm yếu</p>
          <p class="narrative js-cons" style="font-size:14px;margin:0;color:var(--rose);"></p>
        </div>
        <div class="panel">
          <p class="panel-eyebrow">Thước đo tính được</p>
          <p class="narrative js-measure" style="font-size:14px;margin:0 0 16px;"></p>
          <div class="stat-card" style="background:#F4F8F7;">
            <span class="stat-label">KHI NÀO NÊN DÙNG</span>
            <span class="stat-desc js-good" style="font-size:13px;color:var(--ink);"></span>
          </div>
        </div>
      </div>

      <div class="panel panel-narrative">
        <p class="narrative js-narrative" aria-live="polite"></p>
      </div>
    `;

    const $ = sel => root.querySelector(sel);
    const $$ = sel => root.querySelectorAll(sel);

    function box(x,y,w,h,label,fill,stroke){
      return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="6" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/>'+
             '<text x="'+(x+w/2)+'" y="'+(y+h/2+4)+'" font-size="12" font-weight="600" fill="#152426" text-anchor="middle">'+label+'</text>';
    }
    function arrow(x1,y1,x2,y2,color){
      const ang=Math.atan2(y2-y1,x2-x1), ah=9;
      const p1x=x2-ah*Math.cos(ang-0.4), p1y=y2-ah*Math.sin(ang-0.4);
      const p2x=x2-ah*Math.cos(ang+0.4), p2y=y2-ah*Math.sin(ang+0.4);
      return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+color+'" stroke-width="2.4"/>'+
             '<polygon points="'+x2+','+y2+' '+p1x+','+p1y+' '+p2x+','+p2y+'" fill="'+color+'"/>';
    }

    function drawDiagram(key){
      const teal='#EAF6F5', tealS='#0E8A82', rose='#FDECEC', roseS='#BD4257', steel='#EEF1F5', steelS='#3E5C76';
      let svg='';
      // trục thời gian phía dưới
      const timeY=210;
      if(key==='cohort'){
        // phơi nhiễm → theo dõi → bệnh (forward)
        svg += box(40,90,130,50,'Phơi nhiễm',teal,tealS);
        svg += box(40,20,130,50,'Không phơi nhiễm',steel,steelS);
        svg += arrow(175,80,300,80,tealS);
        svg += box(300,20,150,50,'theo dõi thời gian',rose,'#CBD5D5');
        svg += arrow(455,80,560,80,tealS);
        svg += box(560,55,60,50,'Bệnh?',rose,roseS);
        svg += arrow(60,timeY,600,timeY,'#9AA');
        svg += '<text x="330" y="'+(timeY+18)+'" font-size="10" fill="#51666B" text-anchor="middle">thời gian → (nhìn về tương lai)</text>';
      } else if(key==='casecontrol'){
        // bệnh/chứng ← hỏi ngược ← phơi nhiễm trong quá khứ (backward)
        svg += box(470,90,130,50,'Ca bệnh',rose,roseS);
        svg += box(470,20,130,50,'Nhóm chứng (khỏe)',steel,steelS);
        svg += arrow(465,80,340,80,roseS);
        svg += box(190,20,150,50,'hỏi tiền sử',teal,'#CBD5D5');
        svg += arrow(185,80,80,80,roseS);
        svg += box(20,55,60,50,'Đã phơi nhiễm?',teal,tealS);
        svg += arrow(600,timeY,60,timeY,'#9AA');
        svg += '<text x="330" y="'+(timeY+18)+'" font-size="10" fill="#51666B" text-anchor="middle">← nhìn về quá khứ (từ bệnh truy ngược phơi nhiễm)</text>';
      } else {
        // cắt ngang: đo đồng thời
        svg += box(250,20,150,50,'Một thời điểm',rose,'#CBD5D5');
        svg += box(90,120,180,50,'Phơi nhiễm? (đo ngay)',teal,tealS);
        svg += box(380,120,180,50,'Bệnh? (đo ngay)',rose,roseS);
        svg += arrow(325,75,200,115,steelS);
        svg += arrow(325,75,450,115,steelS);
        svg += '<text x="325" y="'+(timeY-5)+'" font-size="10" fill="#51666B" text-anchor="middle">chụp một tấm ảnh — không có chiều thời gian</text>';
      }
      $('.js-diagram').innerHTML = svg;
    }

    function render(){
      const d = designs[currentKey];
      $('.js-label').textContent = d.label + ' — ' + d.start;
      drawDiagram(currentKey);
      $('.js-pros').textContent = d.pros;
      $('.js-cons').textContent = d.cons;
      $('.js-measure').textContent = d.measure;
      $('.js-good').textContent = d.good;

      let msg;
      if(currentKey==='cohort'){
        msg = 'Thuần tập bắt đầu từ <b class="highlight-text">phơi nhiễm</b> và theo dõi về phía trước, nên xác định được trình tự thời gian — điểm mạnh nhất cho suy luận nhân quả. Đổi lại: chậm, tốn kém, kém hiệu quả với bệnh hiếm.';
      } else if(currentKey==='casecontrol'){
        msg = 'Bệnh–chứng bắt đầu từ <b class="highlight-text">kết cục (bệnh)</b> rồi truy ngược phơi nhiễm, nên rất hiệu quả cho bệnh hiếm và cho kết quả nhanh. Đổi lại: dễ mắc sai số nhớ lại và khó chắc chắn về trình tự thời gian.';
      } else {
        msg = 'Cắt ngang đo <b class="highlight-text">đồng thời</b> phơi nhiễm và bệnh tại một thời điểm, nên nhanh và rẻ để mô tả gánh nặng bệnh. Đổi lại: <b class="warn-text">không biết cái gì có trước</b> nên rất khó kết luận nhân quả.';
      }
      $('.js-narrative').innerHTML = msg;
    }

    let currentKey = 'cohort';
    $$('.js-design').forEach(btn=>{
      btn.addEventListener('click', ()=>{ currentKey = btn.dataset.key; render(); });
    });
    render();
  }
});
