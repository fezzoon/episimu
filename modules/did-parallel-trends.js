/* Module: Difference-in-Differences — nhóm: causal, status: ready */

EPI_MODULES.push({
  id: 'did-parallel-trends',
  group: 'causal',
  title: 'Sai biệt kép (DID) & xu hướng song song',
  summary: 'Cách tách tác động thật của một can thiệp khỏi những thay đổi vốn đã diễn ra.',
  status: 'ready',
  intro: {
    plain: 'Giả sử một tỉnh áp dụng chính sách y tế mới và sau đó tỷ lệ bệnh giảm. Làm sao biết chính sách thực sự có tác dụng, hay tỷ lệ bệnh vốn đã giảm sẵn vì lý do khác? "Sai biệt kép" (DID) là cách so sánh nhóm được can thiệp với một nhóm tương tự KHÔNG được can thiệp, để tách riêng tác động thật.',
    why: 'Đây là một trong những công cụ mạnh nhất để đánh giá chính sách khi không thể làm thử nghiệm ngẫu nhiên. Nếu chỉ nhìn nhóm can thiệp trước-sau, ta dễ gán nhầm mọi thay đổi cho chính sách. DID dùng nhóm chứng làm "phản thực" — ước lượng điều gì lẽ ra đã xảy ra nếu không can thiệp.',
    example: 'Tỉnh A triển khai chương trình tiêm chủng, tỉnh B (tương tự) thì không. Nếu bệnh ở tỉnh A giảm 15 ca còn tỉnh B giảm 3 ca trong cùng kỳ, thì phần "giảm chung" 3 ca là do xu hướng chung (thời tiết, kinh tế...), và tác động thật của chương trình chỉ là 12 ca chênh lệch.',
    howto: 'Kéo số liệu của hai nhóm ở hai thời điểm. Đường nét đứt là "phản thực" — quỹ đạo mà nhóm can thiệp lẽ ra đi theo nếu không có can thiệp. Khoảng cách giữa đường thật và đường phản thực chính là ước lượng DID. Lưu ý giả định then chốt: hai nhóm phải có "xu hướng song song" trước can thiệp.',
  },
  render(root){
    root.innerHTML = `
      <div class="module-hero">
        <h2>Chính sách thực sự có tác dụng, hay tỷ lệ bệnh vốn đã giảm sẵn?</h2>
        <p>Khi một nhóm được can thiệp và tình hình cải thiện, ta không thể vội gán công cho can thiệp — có thể mọi thứ vốn đã thay đổi theo xu hướng chung. Sai biệt kép so sánh với một nhóm chứng để tách riêng tác động thật.</p>
      </div>

      <div class="panel">
        <div class="fields-row">
          <div class="field">
            <label>Nhóm can thiệp — TRƯỚC <span class="hint">(tỷ lệ/100k)</span></label>
            <input type="range" class="js-tb" min="20" max="60" value="50">
            <span class="value js-tbOut">50</span>
          </div>
          <div class="field">
            <label>Nhóm can thiệp — SAU</label>
            <input type="range" class="js-ta" min="10" max="60" value="35">
            <span class="value js-taOut">35</span>
          </div>
          <div class="field">
            <label>Nhóm chứng — TRƯỚC</label>
            <input type="range" class="js-cb" min="20" max="60" value="48">
            <span class="value js-cbOut">48</span>
          </div>
          <div class="field">
            <label>Nhóm chứng — SAU</label>
            <input type="range" class="js-ca" min="10" max="60" value="45">
            <span class="value js-caOut">45</span>
          </div>
        </div>
      </div>

      <div class="grid-two">
        <div class="panel">
          <p class="panel-eyebrow">Hai nhóm theo thời gian</p>
          <svg class="chart js-plot" viewBox="0 0 440 320" role="img" aria-label="Biểu đồ DID"></svg>
          <div class="chart-legend">
            <span><i class="line line-teal"></i>nhóm can thiệp</span>
            <span><i class="line line-steel"></i>nhóm chứng</span>
            <span style="color:var(--amber);">- - phản thực</span>
          </div>
        </div>

        <div class="panel">
          <p class="panel-eyebrow">Phân tách tác động</p>
          <table class="data-table" style="font-size:13px;">
            <tbody>
              <tr><td class="rowlabel">Thay đổi nhóm can thiệp</td><td class="num js-dTreat">—</td></tr>
              <tr><td class="rowlabel">Thay đổi nhóm chứng (xu hướng chung)</td><td class="num js-dCtrl">—</td></tr>
              <tr><td class="rowlabel">Tác động thật của can thiệp (DID)</td><td class="num total js-did" style="color:var(--teal-dark);">—</td></tr>
            </tbody>
          </table>
          <div class="stat-cards" style="margin-top:12px;">
            <div class="stat-card">
              <span class="stat-label">SAI BIỆT KÉP (DID)</span>
              <span class="stat-value c-tp js-didBig">—</span>
              <span class="stat-desc">phần thay đổi do chính can thiệp gây ra</span>
            </div>
          </div>
          <details class="formula-box" style="margin-top:12px;">
            <summary>Xem công thức</summary>
            <pre>DID = (CanThiệp_sau − CanThiệp_trước)
      − (Chứng_sau − Chứng_trước)

Phản thực = CanThiệp_trước + (Chứng_sau − Chứng_trước)
(quỹ đạo nhóm can thiệp lẽ ra đi theo nếu KHÔNG can thiệp)</pre>
          </details>
        </div>
      </div>

      <div class="panel panel-narrative">
        <p class="narrative js-narrative" aria-live="polite"></p>
      </div>
    `;

    const $ = sel => root.querySelector(sel);
    const $$ = sel => root.querySelectorAll(sel);

    function drawPlot(tb, ta, cb, ca, cf){
      const W=440,H=320, mL=44,mR=20,mT=20,mB=44;
      const pw=W-mL-mR, ph=H-mT-mB;
      const vals=[tb,ta,cb,ca,cf];
      const vMax=Math.max(...vals)+5, vMin=Math.max(0,Math.min(...vals)-5);
      const xB=mL+pw*0.25, xA=mL+pw*0.75;
      const y = v => mT + (1-(v-vMin)/(vMax-vMin))*ph;

      const yticks=[vMin, Math.round((vMin+vMax)/2), Math.round(vMax)];
      const yg=yticks.map(v=>
        '<line x1="'+mL+'" y1="'+y(v)+'" x2="'+(W-mR)+'" y2="'+y(v)+'" stroke="#E4EAEA"/>'+
        '<text x="'+(mL-6)+'" y="'+(y(v)+3)+'" font-size="9.5" fill="#51666B" text-anchor="end">'+v+'</text>'
      ).join('');

      function line(x1,y1,x2,y2,color,dash){
        return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+color+'" stroke-width="2.4"'+(dash?' stroke-dasharray="5 4"':'')+'/>';
      }
      function dot(x,y,color){ return '<circle cx="'+x+'" cy="'+y+'" r="4.5" fill="'+color+'" stroke="#fff" stroke-width="1.5"/>'; }

      $('.js-plot').innerHTML = yg +
        // nhãn trục thời gian
        '<text x="'+xB+'" y="'+(H-mB+18)+'" font-size="10.5" fill="#51666B" text-anchor="middle">TRƯỚC</text>'+
        '<text x="'+xA+'" y="'+(H-mB+18)+'" font-size="10.5" fill="#51666B" text-anchor="middle">SAU</text>'+
        '<line x1="'+((xB+xA)/2)+'" y1="'+mT+'" x2="'+((xB+xA)/2)+'" y2="'+(H-mB)+'" stroke="#CBD5D5" stroke-dasharray="2 3"/>'+
        '<text x="'+((xB+xA)/2)+'" y="'+(mT-6)+'" font-size="9.5" fill="#9A5215" text-anchor="middle">↑ can thiệp</text>'+
        // nhóm chứng
        line(xB,y(cb),xA,y(ca),'#3E5C76',false)+
        // phản thực (từ điểm can thiệp trước, theo độ dốc nhóm chứng)
        line(xB,y(tb),xA,y(cf),'#D97D3D',true)+
        // nhóm can thiệp thật
        line(xB,y(tb),xA,y(ta),'#0E8A82',false)+
        // khoảng cách DID (đường dọc ở SAU giữa thật và phản thực)
        '<line x1="'+xA+'" y1="'+y(ta)+'" x2="'+xA+'" y2="'+y(cf)+'" stroke="#BD4257" stroke-width="1.5" stroke-dasharray="2 2"/>'+
        dot(xB,y(cb),'#3E5C76')+dot(xA,y(ca),'#3E5C76')+
        dot(xB,y(tb),'#0E8A82')+dot(xA,y(ta),'#0E8A82')+dot(xA,y(cf),'#D97D3D')+
        '<text x="'+(xA+8)+'" y="'+((y(ta)+y(cf))/2)+'" font-size="10" fill="#BD4257">DID</text>';
    }

    function render(){
      const tb=+$('.js-tb').value, ta=+$('.js-ta').value, cb=+$('.js-cb').value, ca=+$('.js-ca').value;
      $('.js-tbOut').textContent=tb; $('.js-taOut').textContent=ta;
      $('.js-cbOut').textContent=cb; $('.js-caOut').textContent=ca;

      const dTreat = ta-tb;
      const dCtrl = ca-cb;
      const did = dTreat - dCtrl;
      const cf = tb + dCtrl; // phản thực tại thời điểm sau

      drawPlot(tb,ta,cb,ca,cf);

      const fmt = x => (x>0?'+':'')+x;
      $('.js-dTreat').textContent = fmt(dTreat);
      $('.js-dCtrl').textContent = fmt(dCtrl);
      $('.js-did').textContent = fmt(did);
      $('.js-didBig').textContent = fmt(did);

      const dir = did<0 ? 'giảm' : (did>0 ? 'tăng' : 'không đổi');
      $('.js-narrative').innerHTML =
        'Nhóm can thiệp thay đổi <b class="highlight-text">'+fmt(dTreat)+'</b>, nhưng nhóm chứng cũng thay đổi <b class="highlight-text">'+fmt(dCtrl)+
        '</b> do các xu hướng chung không liên quan đến can thiệp. Tách phần chung ra, tác động thật của can thiệp là <b class="highlight-text">'+fmt(did)+
        '</b> — tức can thiệp làm kết cục <b class="highlight-text">'+dir+'</b> thêm '+Math.abs(did)+' đơn vị so với nếu không làm gì. '+
        '<br><span style="color:var(--ink-soft);">Giả định then chốt: nếu không can thiệp, nhóm can thiệp lẽ ra thay đổi song song với nhóm chứng (đường nét đứt). Nếu giả định này sai, ước lượng DID sẽ chệch.</span>';
    }

    $$('.js-tb, .js-ta, .js-cb, .js-ca').forEach(s => s.addEventListener('input', render));
    render();
  }
});
