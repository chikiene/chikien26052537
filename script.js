'use strict';
// Các biểu tượng nét mảnh dùng chung, không yêu cầu thư viện bên ngoài.
const paths = {
  download:'M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4',
  menu:'M3 5h18M3 12h18M3 19h18', close:'M5 5l14 14M19 5 5 19',
  arrow:'M3 12h18m-7-7 7 7-7 7', right:'m9 5 7 7-7 7', left:'m15 5-7 7 7 7',
  up:'M12 21V3m-7 7 7-7 7 7', external:'M14 4h6v6m-1-5-9 9M9 5H5q-2 0-2 2v12q0 2 2 2h12q2 0 2-2v-4',
  images:'M8 3h12q1 0 1 1v12q0 1-1 1H8q-1 0-1-1V4q0-1 1-1ZM3 7v12q0 2 2 2h12M7 14l5-5 3 3 2-2 4 4M17 6.5h.01',
  route:'M6 14.5c-1.5-1.8-4-4.7-4-7a4 4 0 1 1 8 0c0 2.3-2.5 5.2-4 7Zm0-7h.01M18 21c-1.5-2-4-5-4-7a4 4 0 1 1 8 0c0 2-2.5 5-4 7Zm0-7h.01M3 18q1 2 4 2h3m5-16h3q2 0 2 2',
  checkCircle:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0Zm-14-0 3 3 5-6',
  cap:'M2 9l10-5 10 5-10 5L2 9Zm4 3v5q6 5 12 0v-5m4-3v8',
  mail:'M4 4h16q2 0 2 2v12q0 2-2 2H4q-2 0-2-2V6q0-2 2-2Zm-2 3 10 7 10-7',
  bot:'M5 7h14q2 0 2 2v9q0 2-2 2H5q-2 0-2-2V9q0-2 2-2ZM9 12v2m6-2v2M12 7V3H9M1 12v3m22-3v3',
  data:'M20 6A8 3 0 1 1 4 6a8 3 0 1 1 16 0Zm-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0',
  pen:'m3 21 1-5L17 3q1-1 2 0l2 2q1 1 0 2L8 20l-5 1Zm12-16 4 4M13 21h8',
  users:'M16 21v-2q0-5-7-5t-7 5v2M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm4-4q6 4 0 8m1 4q4 1 4 6',
  compass:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM17 7l-3 7-7 3 3-7Z',
  folder:'M2 7q0-2 2-2h5l2 2h9q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V7Zm0 4h20',
  search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
  zoom:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6M7 10h6m-3-3v6',
  minus:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6M7 10h6',
  shield:'M12 2q-5 3-9 3 0 14 9 17 9-3 9-17-4 0-9-3Zm-4 10 3 3 5-6',
  quote:'M4 18h6V9H6q0-3 4-4V3Q2 4 2 12v6zm12 0h6V9h-4q0-3 4-4V3q-8 1-8 9v6z',
  play:'M7 4v16l13-8Z'
};
const $ = (sel, root=document) => root.querySelector(sel);
const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));
const icon = key => `<svg aria-hidden="true" class="icon i-${key}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[key]}"/></svg>`;
$$('[data-i]').forEach(e=>e.outerHTML=icon(e.dataset.i));
const idNumber = i => String(i+1).padStart(2,'0');
const tagList = items => `<div class="tags">${items.map(t=>`<span>${t}</span>`).join('')}</div>`;
const link = (url,label) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ${icon('external')}</a>`;
const table = (head,rows) => `<div class="table-wrap"><table><thead><tr>${head.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map((item,i)=>`<td data-field="${head[i]}">${item}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const picture = i => `<img class="topic" src="./bai-${i+1}.webp" alt="" width="82" height="82">`;

// Các thẻ và mốc dùng chung dữ liệu với hộp thoại bài tập.
$('#road').innerHTML=duAn.map((p,i)=>`<li><a href="#bai-${i+1}" aria-label="Bài ${i+1}. ${p.name}. Xem chi tiết">
  ${picture(i)}<span>Bài ${idNumber(i)}</span><b>${p.short}</b></a></li>`).join('');
$('#project-list').innerHTML=duAn.map((p,i)=>`<article class="project reveal t${i+1}">
  <div class="project-top">${picture(i)}<span>Bài ${idNumber(i)}</span></div><h3>${p.name}</h3>
  <p>${p.desc}</p>${tagList(p.tools.slice(0,2))}
  <a class="inline-link stretch" href="#bai-${i+1}" aria-label="Xem chi tiết bài ${i+1}">Xem chi tiết ${icon('arrow')}</a>
  </article>`).join('');
// Trang bìa chọn ảnh tiêu biểu. Các ảnh trong bài vẫn theo thứ tự của báo cáo gốc.
const proofCovers = [[2,8],[0],[2],[3],[2],[0]];
const mediaLabel = (p,i)=> i===1?'Bảng và kết quả tra cứu':p.media.filter(([file])=>!file.endsWith('.mp4')).length+' ảnh';
$('#gallery').innerHTML=duAn.map((p,i)=>{
  const clip=p.media.findIndex(([file])=>file.endsWith('.mp4'));
  const count=mediaLabel(p,i);
  return `<article class="proof reveal" data-type="${p.type}">
    <div class="preview col-${i+1}">${proofCovers[i].map(j=>{
      const [file,cap]=p.media[j];
      return `<button class="open-preview" data-view="${i}" data-slide="${j}" aria-label="Xem ảnh ${j+1} của Bài ${i+1}. ${cap}"><img loading="lazy" src="./${file}" alt="${cap}"></button>`;
    }).join('')}</div>
    <div class="proof-info">
      <div class="proof-label"><span class="kicker">Bài ${idNumber(i)}</span><span>${count}</span></div>
      <h3>${p.evidence}</h3><p>${p.description}</p>
      <div class="proof-actions">
        <button class="inline-link stretch" data-view="${i}" aria-label="Xem chi tiết minh chứng bài ${i+1}">Xem chi tiết ${icon('arrow')}</button>
        ${clip<0?'':`<button class="watch" data-view="${i}" data-slide="${clip}" aria-label="Xem video Bài 5, 38 giây">${icon('play')} Video 0:38</button>`}
      </div>
    </div>
  </article>`;
}).join('');

// Báo cáo trong thư mục bài tập, hoặc URL Blob khi đóng gói thành một trang ngoại tuyến.
const wordFile = i => './bai-'+idNumber(i)+'.docx';
function wordAttachment(i){
  return `<a class="word-download" href="${wordFile(i)}" download="Bai-${idNumber(i)}.docx" aria-label="Tải báo cáo Bài ${i+1} dạng Word">
    <span class="word-mark" aria-hidden="true">W</span>
    <span class="word-meta"><strong>Báo cáo Bài ${i+1}</strong><small>Microsoft Word · DOCX</small></span>
    <span class="word-action">${icon('download')}<span>Tải tệp</span></span>
  </a>`;
}

// Ảnh minh chứng trong báo cáo. Có thể xem từng ảnh hoặc mở cả bộ theo chiều dọc.
function photoPanel(p,i){
  const photos=p.media.filter(([file])=>!file.endsWith('.mp4'));
  const multiple=photos.length>1;
  return `<section class="photo-panel" id="minh-chung-bai" aria-labelledby="photo-heading">
    <div class="photo-heading"><h3 id="photo-heading">Sản phẩm và minh chứng</h3>
      ${multiple ? '<button type="button" id="expand-album" aria-expanded="false" aria-controls="album">Xem tất cả</button>':''}
    </div>
    ${wordAttachment(i)}
    <div class="mini" id="album" data-lesson="${i+1}">${photos.map(([file,cap],n)=>`<figure class="evidence-shot" ${n===0?'':'hidden'}>
      <button class="photo-frame" data-view="${i}" data-slide="${n}" aria-label="Mở ảnh ${n+1}. ${cap}">
        <img src="./${file}" alt="${cap}" decoding="async">
      </button>
      <figcaption><span class="order">${idNumber(n)}</span><span>${cap}</span><button class="inline-link magnify" data-view="${i}" data-slide="${n}" aria-label="Xem ảnh ${n+1} ở kích thước lớn">${icon('zoom')} <span>Phóng to</span></button></figcaption>
    </figure>`).join('')}</div>
    ${multiple?`<div class="photo-control" aria-label="Chọn ảnh minh chứng">
      <button class="square" type="button" id="shot-back" aria-label="Ảnh trước">${icon('left')}</button>
      <div class="shot-index">${photos.map((_,n)=>`<button type="button" aria-label="Ảnh ${n+1} trên ${photos.length}" data-photo="${n}">${n+1}</button>`).join('')}</div>
      <button class="square" type="button" id="shot-forward" aria-label="Ảnh tiếp theo">${icon('right')}</button>
    </div><div class="sr" id="shot-status" aria-live="polite"></div>`:''}
  </section>`;
}
function initPhotoPanel(){
  const album=$('#album'), photos=$$('.evidence-shot',album), expand=$('#expand-album');
  if(!expand)return;
  let page=0, expanded=false;
  const refresh=next=>{
    page=(next+photos.length)%photos.length;
    photos.forEach((photo,n)=>photo.hidden=!expanded&&n!==page);
    $$('[data-photo]',report).forEach((b,n)=>b.setAttribute('aria-pressed',n===page));
    $('#shot-status').textContent=expanded?`Hiển thị cả ${photos.length} ảnh.`:`Ảnh ${page+1} trên ${photos.length}. ${$('img',photos[page]).alt}`;
  };
  $('#shot-back').onclick=()=>refresh(page-1);
  $('#shot-forward').onclick=()=>refresh(page+1);
  $$('[data-photo]',report).forEach(b=>b.onclick=()=>refresh(Number(b.dataset.photo)));
  expand.onclick=()=>{
    expanded=!expanded;
    expand.setAttribute('aria-expanded',expanded);
    expand.textContent=expanded?'Xem từng ảnh':'Xem tất cả';
    $('.photo-control',report).hidden=expanded;
    album.classList.toggle('expanded',expanded);
    refresh(page);
  };
  refresh(0);
  // Vuốt qua các ảnh khi đang ở chế độ xem từng ảnh.
  addSwipe(album,delta=>{if(!expanded)refresh(page+delta)});
}
function addSwipe(area,onMove){
  let start;
  area.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
  area.addEventListener('touchend',e=>{
    if(!start||e.touches.length)return;
    const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
    if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.5)onMove(dx<0?1:-1);
    start=null;
  },{passive:true});
}

$('#skills-list').innerHTML=kyNang.map(([key,name,info,level,usage])=>`<tr>
  <th scope="row"><span>${icon(key)}${name}</span></th><td>${info}</td><td><span class="level ${level==='Thành thạo'?'strong':''}">${level}</span></td><td data-field="Ứng dụng">${usage}</td></tr>`).join('');
// Mỗi cung biểu diễn một kỹ năng. Biểu đồ và bảng cùng đọc dữ liệu từ kyNang.
const skillGroups = [...new Set(kyNang.map(row=>row[3]))];
const ring = $('.skill-ring'), arcs = $('#skill-arcs'), options = $('#skill-options');
const totalSkills = kyNang.length, slice = 100/totalSkills;
let offset = 0, selectedGroup = -1;
$('#skill-count').textContent = totalSkills;
const summary = skillGroups.map((level,group)=>{
  const count = kyNang.filter(row=>row[3]===level).length;
  const percent = (count*slice).toLocaleString('vi-VN',{maximumFractionDigits:1})+'%';
  const colorClass = level==='Thành thạo'?'mastered':'improving';
  for(let n=0;n<count;n++){
    const arc = document.createElementNS('http://www.w3.org/2000/svg','circle');
    const settings={cx:100,cy:100,r:80,fill:'none',pathLength:100,
      'stroke-width':28,'stroke-dasharray':(slice-.85)+' '+(100-slice+.85),
      'stroke-dashoffset':-(offset+.425),transform:'rotate(-90 100 100)',
      'class':colorClass,'data-group':group};
    Object.entries(settings).forEach(([key,value])=>arc.setAttribute(key,value));
    arcs.append(arc);
    offset+=slice;
  }
  const button = document.createElement('button');
  button.className='skill-choice '+colorClass;
  button.setAttribute('aria-pressed','false');
  button.setAttribute('aria-controls','skills-list');
  button.innerHTML='<span class="skill-dot"></span><b>'+level+'</b><span>'+count+' kỹ năng</span><strong>'+percent+'</strong>';
  button.onclick=()=>filterSkills(group);
  options.append(button);
  return count+' kỹ năng ở mức '+level.toLowerCase()+' ('+percent+')';
});
ring.setAttribute('aria-label',summary.join(', '));
function filterSkills(group){
  selectedGroup=selectedGroup===group?-1:group;
  const all=selectedGroup===-1;
  $$('#skill-options button').forEach((button,i)=>button.setAttribute('aria-pressed',i===selectedGroup));
  $$('#skill-arcs circle').forEach(circle=>circle.classList.toggle('dimmed',!all&&Number(circle.dataset.group)!==selectedGroup));
  $$('#skills-list tr').forEach((row,i)=>row.hidden=!all&&kyNang[i][3]!==skillGroups[selectedGroup]);
  $('#clear-level').hidden=all;
  $('#skill-status').textContent=all?'Chọn một mức trên biểu đồ để lọc bảng kỹ năng.':
    'Bảng đang hiển thị '+$$('#skills-list tr:not([hidden])').length+' kỹ năng ở mức '+skillGroups[selectedGroup].toLowerCase()+'.';
}
arcs.onclick=e=>{if(e.target.matches('circle'))filterSkills(Number(e.target.dataset.group))};
$('#clear-level').onclick=()=>{const button=options.children[selectedGroup];filterSkills(-1);button?.focus({preventScroll:true})};

$$('[data-filter]').forEach(btn=>btn.onclick=()=>{
  $$('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b===btn));
  $$('.proof').forEach(card=>{
    card.hidden=btn.dataset.filter!=='all'&&!card.dataset.type.split(" ").includes(btn.dataset.filter);
    card.classList.add('in');
  });
  const playBtn=$('.proof .watch');
  const photoBtn=$('.proof[data-type~="video"] .stretch');
  const videoMode=btn.dataset.filter==='video';
  playBtn.hidden=videoMode||btn.dataset.filter==='anh';
  const thumb=$('.proof[data-type~="video"] .open-preview');
  thumb.hidden=videoMode;
  const preview=thumb.parentElement;
  $('.open-film',preview)?.remove();
  if(videoMode)preview.insertAdjacentHTML('beforeend',`<button class="open-preview open-film" data-view="${playBtn.dataset.view}" data-slide="${playBtn.dataset.slide}" aria-label="Phát video minh họa"><img src="./video.webp" alt="Hai khoản chi bằng nhau có bị ghi trùng?"></button>`);
  photoBtn.dataset.slide=videoMode?playBtn.dataset.slide:'0';
  photoBtn.innerHTML=(videoMode?'Xem video 0:38':'Xem chi tiết')+' '+icon('arrow');
  photoBtn.setAttribute('aria-label',videoMode?'Xem video Bài 5, 38 giây':'Xem chi tiết minh chứng bài 5');
  $('#filter-status').textContent=`Đang hiển thị ${$$('.proof:not([hidden])').length} bộ minh chứng.`;
});

// Nội dung đặc thù của sáu dự án
function searchPanel(){
 const rows=nguon.map(([name,author,year,rating,use,limit,url])=>[
   url?link(url,name):name,author,year,`<b>${rating}/25</b>`,use,limit
 ]);
 return `<h3>Tra cứu lại nguồn A3</h3>
   <section class="scholar-record" aria-label="Kết quả đối chiếu nguồn A3">
     <h4>${icon('search')} Google Scholar</h4>
     <code>MPPT Sera incremental conductance 2013</code>
     <p>${link('https://ieeexplore.ieee.org/abstract/document/6517453/','On the Perturb-and-Observe and Incremental Conductance MPPT Methods for PV Systems')}</p>
     <small>D. Sera, L. Mathe, T. Kerekes, S. V. Spataru và R. Teodorescu · IEEE Journal of Photovoltaics · 2013</small>
     <p>Tên bài, nhóm tác giả và năm công bố khớp với mục A3 trong danh mục. Bài này so sánh trực tiếp hai thuật toán P&amp;O và INC.</p>
     <p>${link('https://scholar.google.com/scholar?q=MPPT+Sera+incremental+conductance+2013','Xem kết quả trên Google Scholar')}</p>
   </section>
   <h3>Cách tìm theo tác giả, tiêu đề và loại tệp</h3><p>Trong báo cáo, mình dùng Google Scholar và IEEE Xplore. Mình bổ sung ba truy vấn Google để tra lại bài của Sera, Esram và Femia.</p>
   <div class="queries">${truyVan.map(([q,why])=>`<div>${link('https://www.google.com/search?q='+encodeURIComponent(q),'<code>'+q+'</code>')}<p>${why}</p></div>`).join('')}</div>
   <p>${link('https://ieeexplore.ieee.org/search/searchresult.jsp?newsearch=true&queryText=MPPT%20Sera%20incremental%20conductance','Đối chiếu trên IEEE Xplore')}</p>
   <section class="catalog"><h3>Đánh giá nguồn học thuật</h3>
   <div class="find"><label>${icon('search')}<input type="search" id="source-search" placeholder="Tìm từ khóa, tác giả hoặc năm" aria-label="Tìm trong 12 nguồn"></label><span id="result-count" role="status">12/12 nguồn</span></div>
   ${table(['Nguồn thông tin','Tác giả / Tổ chức','Năm công bố','Độ tin cậy','Lý do chọn','Hạn chế'],rows)}
   <p id="empty" hidden>Không tìm thấy tài liệu phù hợp. Hãy thử “Sera” hoặc “2013”.</p></section>
   <p class="note">Điểm do mình tự đánh giá trong báo cáo. Tên tài liệu được dịch rút gọn. Xem nhan đề đầy đủ trong danh mục tham khảo của báo cáo Word.</p>`;
}
// Bản trình chiếu độc lập được biên tập từ mục 4 của báo cáo.
function deckPanel(){
  return `<section class="deck" aria-label="Bảy trang trình chiếu" tabindex="0">
    <div class="deck-frame" aria-live="polite"></div>
    <div class="deck-toolbar">
      <button class="square" type="button" data-page-change="-1" aria-label="Trang chiếu trước">${icon('left')}</button>
      <div class="slide-dots">${trangChieu.map((item,n)=>`<button type="button" data-page="${n}" aria-label="Trang ${n+1}. ${item[0]}">${n+1}</button>`).join('')}</div>
      <button class="square" type="button" data-page-change="1" aria-label="Trang chiếu tiếp">${icon('right')}</button>
    </div></section>
    <p class="note">Bản xem trên web được trình bày lại từ mục 4 của báo cáo Word. Chọn số trang hoặc dùng phím mũi tên để chuyển trang.</p>`;
}
function setupDeck(){
  const deck=$('.deck',report);
  if(!deck)return;
  const points=[
    ['Hà Chí Kiên · KTKT 1','Ứng dụng trong nghề nghiệp và trách nhiệm của người làm kiểm toán.'],
    ['Dữ liệu ngày càng nhiều','Hóa đơn, phiếu giao hàng và sổ chi tiết cần được đối chiếu chính xác.'],
    ['Đọc và đối chiếu chứng từ','Công cụ có thể gợi ý các giao dịch cần kiểm tra, phân tích xu hướng và hỗ trợ dự báo.'],
    ['Từ kế hoạch đến báo cáo','Chọn vùng rủi ro, thu thập bằng chứng, đánh giá kết quả rồi lập báo cáo.'],
    ['Một cảnh báo cần thêm bằng chứng','Đối chiếu tự động giúp tiết kiệm thời gian. Dữ liệu thiếu hoặc sai có thể dẫn đến cảnh báo nhầm.'],
    ['Bảo mật và độc lập','Bảo vệ thông tin khách hàng, xem xét thiên lệch và ghi nhận rõ phần việc có sự hỗ trợ của công cụ.'],
    ['Ai chịu trách nhiệm?','Kiểm toán viên phải kiểm tra chứng từ gốc, giải thích quyết định và chịu trách nhiệm về kết luận.']
  ];
  const visuals=[['Kế toán','Kiểm toán'],['Chứng từ','Sổ sách'],['Dữ liệu','Cảnh báo'],['Kế hoạch','Bằng chứng','Đánh giá','Báo cáo'],['Hóa đơn 000128','Hóa đơn 000129'],['Bảo mật','Minh bạch','Độc lập'],['Kiểm tra','Kết luận']];
  let index=0;
  function show(n){
    index=(n+trangChieu.length)%trangChieu.length;
    const title=index===0?trangChieu[0][1].slice(0,-1):points[index][0];
    const sub=index===0?points[index][0]:trangChieu[index][0];
    $('.deck-frame',deck).innerHTML=`<div class="deck-bar"><span>${sub}</span><b>${idNumber(index)} / 07</b></div>
      <div class="deck-content"><strong>${title}</strong><p>${points[index][1]}</p></div>
      <div class="deck-visual">${visuals[index].map(item=>`<span>${item}</span>`).join('')}</div>`;
    $$('[data-page]',deck).forEach((btn,j)=>btn.setAttribute('aria-pressed',index===j));
  }
  deck.onclick=e=>{
    const btn=e.target.closest('button');
    if(btn)show(btn.hasAttribute('data-page')?Number(btn.dataset.page):index+Number(btn.dataset.pageChange));
  };
  deck.onkeydown=e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();e.stopPropagation();
      show(index+(e.key==='ArrowLeft'?-1:1));
      if(e.target.hasAttribute('data-page'))$('[data-page="'+index+'"]',deck).focus({preventScroll:true});
    }
  };
  show(0);
}
const projectParts = [
 () => `<h3>Cách mình tổ chức thư mục môn học</h3>
   <p>Trong bài thực hành, mình đặt TaiLieu bên trong ThucHanh_HaChiKien. Khi đóng gói bài này, mình tách riêng báo cáo, tài liệu tra cứu, ảnh thao tác và bản trình bày cuối cùng để dễ tìm đúng tệp.</p>
   <div class="folders"><strong>${icon('folder')} NMCNS</strong>
     <div>01_BaiTap <small>Báo cáo Word của Bài 1</small></div><div>02_TaiLieuThamKhao <small>Danh sách phím tắt trong báo cáo</small></div>
     <div>03_HinhAnhMinhChung <small>Ảnh chụp theo thao tác</small></div><div>04_SanPhamCuoiKy <small>Bản trình bày 12 bước kèm ảnh</small></div>
   </div>
   <h4>Quy tắc đặt tên</h4><code class="file-example">STT_TenBaiTap_NgayThucHien_PhienBan<br>01_QuanLyTep_20261228_v01.docx</code>
   <p>Số 01 là thứ tự bài. Mình ghi ngày đóng gói theo thứ tự năm, tháng, ngày và đặt v01 cho bản đầu tiên. Khi có bản sửa, mình tăng số phiên bản để tránh gửi nhầm tệp.</p>
   <a class="folder-link inline-link" href="./NMCNS.zip" download="NMCNS.zip">${icon('download')} Tải thư mục thực hành Bài 1 (ZIP)</a>`,
 searchPanel,
 () => `<h3>Kết quả chín lượt thử trên ChatGPT</h3>
    ${table(['Tác vụ','Cơ bản','Cải tiến','Nâng cao'],thuNghiem)}
    <p class="note">Bảng tóm tắt ba tác vụ theo nhật ký trong báo cáo. Bốn ảnh ở dưới ghi lại quá trình thử với bài đọc.</p>
    <h3>Hai câu lệnh đầu khi tóm tắt bài đọc</h3>
    <div class="versions"><article><h4>01 · Ban đầu</h4><small>Diễn đạt lại từ nhật ký thử nghiệm</small><blockquote>Tóm tắt đoạn tài liệu về hiệu ứng nhà kính.</blockquote><p>Bản đầu chỉ khoảng hai câu, chưa tách riêng nguyên nhân và giải pháp.</p></article>
    <article><h4>02 · Cải tiến</h4><small>Trích yêu cầu trong ảnh thử nghiệm</small><blockquote>Hãy tóm tắt tài liệu về hiệu ứng nhà kính dưới đây bằng tiếng Việt, trong khoảng 100–120 từ. Trình bày thành 5 gạch đầu dòng, tập trung vào khái niệm, nguyên nhân, hậu quả và giải pháp. Sử dụng ngôn ngữ rõ ràng, dễ hiểu, phù hợp với sinh viên đại học. Không thêm thông tin không có trong tài liệu.</blockquote><p><b>Kết quả.</b> Bản tóm tắt chia thành năm ý. Phần nhìn thấy trong ảnh tách khái niệm, nguyên nhân, hậu quả và tác động cụ thể.</p></article></div>
    ${table(['Tiêu chí','Prompt ban đầu','Prompt cải tiến','Nhận xét'],bangPrompt)}
    <h4>Câu lệnh mình viết lại sau khi đối chiếu</h4>
    <blockquote>Bạn là trợ giảng môn môi trường. Hãy giúp sinh viên năm nhất ôn tập bằng cách tóm tắt đoạn đọc trong tối đa 120 từ, chia thành 5 ý gồm khái niệm, vai trò tự nhiên, tác động của con người, hệ quả và giải pháp. Mỗi ý phải có căn cứ trong đoạn đọc. Nếu thiếu dữ kiện, ghi “tài liệu chưa nêu”. Không tự thêm số liệu.</blockquote>`,
 () => `<h3>Phân công và kết quả cuối tuần</h3>
   <div class="team-status">${icon('checkCircle')}<strong>Đã hoàn thành ${phanCong.filter(row=>row[3]==='Hoàn thành').length}/${phanCong.length} phần việc</strong><span>Chốt bản nộp vào ngày 7</span></div>
   <div class="team-table">${table(['Thành viên','Nhiệm vụ','Mốc theo nhật ký','Trạng thái','Ghi chú'],phanCong.map(row=>row.map((cell,j)=>j===3?`<span class="task-done">${icon('checkCircle')}${cell}</span>`:cell)))}</div>
   <p class="note">Tên thành viên và nhiệm vụ lấy từ bảng phân công chính thức. Mốc ngày và kết quả hoàn thành dựa trên nhật ký bảy ngày trong báo cáo. Các ảnh bên dưới ghi lại quá trình làm việc.</p>
   <h4>Bộ tài liệu ôn tập đã hoàn tất</h4>
   <p>Nhóm đã hoàn thiện bản tóm tắt lý thuyết kèm sơ đồ, 20 câu trắc nghiệm có đáp án và giải thích, cùng bộ thẻ ghi nhớ thuật ngữ. Phần mình phụ trách gồm bảng đối chiếu với giáo trình và báo cáo chung có hướng dẫn dùng AI an toàn khi ôn tập.</p>`,
 () => `<h3>So sánh ba công cụ</h3>${table(['Công cụ','Kết quả nhận được','Phần mình chỉnh sửa'],sanXuat)}
   <h3>Bài trình chiếu “AI trong Kế toán – Kiểm toán”</h3>
   ${deckPanel()}
   <details class="slide-list"><summary>Nội dung 7 trang trình chiếu</summary><ol class="steps">${trangChieu.map(([name,body])=>`<li><strong>${name}</strong><p>${body}</p></li>`).join('')}</ol></details>
   <p>${link('https://claude.ai/artifact/Xc5KLGAJqdp1UD3GKCXB59','Bản trên Claude')} <small>(yêu cầu đăng nhập)</small></p>
   <h4>Hai khoản chi bằng nhau có bị ghi trùng?</h4>
   <p>Trong 38 giây, video đặt hai khoản chi bằng nhau cạnh nhau để kiểm tra dấu hiệu ghi trùng. Tình huống dùng số liệu giả định.</p>
   <video controls playsinline preload="none" poster="./video.webp" aria-label="Video minh họa kiểm tra hai khoản chi" src="./ai-ke-toan.mp4"></video>
   <details><summary>Nội dung video 38 giây</summary><p>Trong ví dụ giả định, hai dòng chi cùng ngày đều có giá trị 1.200.000 đồng. AI gắn cờ có thể trùng. Người kiểm tra phát hiện hai số hóa đơn 000128 và 000129, hai đơn hàng và phiếu giao riêng. Cần đối chiếu chứng từ trước khi quyết định giữ hay loại một dòng. Video không có lời thoại.</p></details>`,
 () => `<details class="slide-list"><summary>Ba câu lệnh mình đã gửi cho Claude</summary>
   <ol class="steps">
    <li>“Hãy lập dàn ý bài luận khoảng 350 từ về vai trò của kiểm toán nội bộ trong phòng ngừa gian lận, dành cho sinh viên năm nhất ngành kế toán.”</li>
    <li>“Viết một đoạn 80–100 từ về cách kiểm toán nội bộ làm giảm yếu tố 'cơ hội' trong tam giác gian lận, kèm một ví dụ đơn giản.”</li>
    <li>“Hãy gợi ý 3 nguồn học thuật hoặc chuẩn mực uy tín để tôi kiểm chứng nội dung trên&#59; nếu không chắc về chi tiết nào thì nói rõ.”</li>
   </ol>
   </details>
   <h3>Giới hạn khi dùng AI trong bài luận</h3>
    <p>Trong báo cáo, mình tham khảo ${link('https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research','hướng dẫn của UNESCO (2023)')} về quyền chủ động và bảo vệ dữ liệu của người học. Khi hoàn thiện portfolio, mình đọc thêm ${link('https://www.hoasen.edu.vn/online/wp-content/uploads/sites/56/2024/10/QD_1921_Ban_hanh_Quy_dinh_LCHT-31.07.2024.pdf#page=7','quy định liêm chính học thuật của Trường Đại học Hoa Sen')} (2024, khoản 13 Điều 3).</p>
    <p>Trong trường hợp này, giảng viên xác định phạm vi được dùng AI và sinh viên phải khai báo việc sử dụng. Khi làm bài tại UEB, mình cần đọc quy định của chính học phần và hỏi lại giảng viên nếu chưa rõ.</p>
    <h4>Khai báo việc sử dụng Claude trong bài luận</h4><blockquote>Tôi đã sử dụng Claude (Anthropic) ngày 04/12/2026 để gợi ý dàn ý, một đoạn mẫu và nguồn tham khảo cho bài luận này. Tôi đã kiểm tra, chỉnh sửa và chịu trách nhiệm về toàn bộ nội dung nộp.</blockquote>
    <h3>Sáu rủi ro và cách xử lý</h3>${table(['Rủi ro','Tình huống','Cách xử lý'],daoDuc)}
    <h3>Bảy nguyên tắc cá nhân</h3><p>Mình giữ sáu nội dung trong infographic gốc và tách việc chịu trách nhiệm về sản phẩm thành cam kết cuối cùng.</p>
    <ol class="steps commitments">${camKet.map(c=>`<li>${c}</li>`).join('')}</ol>`
];

// Ảnh được đánh số theo thứ tự xuất hiện trong báo cáo, bắt đầu từ 1.
function processPanel(p,i){
  const diary=i===3;
  return `<section class="process" aria-labelledby="process-heading">
    <div class="process-head"><h3 id="process-heading">Quá trình thực hiện</h3>
    <span>${p.steps.length} ${diary?'ngày':'bước'}</span></div>
    <ol class="steps worklog">${p.steps.map(([title,body,photo],n)=>`<li>
      <div class="step-heading"><h4>${diary?'Ngày '+(n+1)+' · ':''}${title}</h4>
      ${photo?`<button type="button" class="step-photo" data-view="${i}" data-slide="${photo-1}" aria-label="Xem ảnh ${photo} của bài ${i+1}. ${p.media[photo-1][1]}">${icon('images')}Ảnh ${photo}</button>`:''}</div>
      <p>${body.replace(/(Ctrl|Shift|Windows) \+ (Delete|[A-Z])/g,'$1 + $2')}</p></li>`).join('')}</ol>
  </section>`;
}
// Điều hướng sâu đến từng bài bằng #bai-1 ... #bai-6. Giữ nguyên vị trí trang khi đóng.
const report=$('#report'), viewer=$('#viewer'), stage=$('#stage');
let active=-1, slide=0, originHash='', trigger;
function renderReport(i){
  const p=duAn[i];
  active=i;
  $('#report-label').textContent='Chương '+(i+1)+' · '+p.ref;
  $('#report-body').innerHTML=`<article>
    <header class="title-box t${i+1}">${picture(i)}<span class="kicker">${p.chapter}</span><h2 id="report-title">Bài tập ${i+1} – ${p.title}</h2></header>
    <div class="prose">
      <h3>Mục tiêu</h3><p>${p.goal}</p><h4>Công cụ sử dụng</h4>${tagList(p.tools)}
      ${processPanel(p,i)}
      ${projectParts[i]()}
      ${photoPanel(p,i)}
      <h3>Phân tích kết quả</h3><p>${p.analysis} ${i===1?link('https://doi.org/10.1109/JPHOTOV.2013.2261118','Sera và cộng sự, 2013'):''}</p>
      <div class="lesson"><h3>Bài học rút ra</h3><p>${p.lesson}</p></div>
      <div class="report-actions"><button type="button" class="inline-link" id="report-top">${icon('up')} Đầu bài</button>
      <a href="${i<5?'#bai-'+(i+2):'#tong-ket'}" class="btn solid">${i<5?'Bài tiếp theo':'Đến tổng kết'} ${icon('arrow')}</a></div>
    </div></article>`;
  initPhotoPanel();
  setupDeck();
  $('#report-top').onclick=()=>{
    report.scrollTop=0;
    $('#jump-photos').focus({preventScroll:true});
  };
  $('#jump-photos').onclick=()=>{
    const target=$('#minh-chung-bai');
    const inset=$('.report-head',report).offsetHeight+12;
    report.scrollTop+=target.getBoundingClientRect().top-report.getBoundingClientRect().top-inset;
    $('.word-download',target).focus({preventScroll:true});
  };
  if(i===1){
    const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d');
    $('#source-search').oninput=e=>{
      let count=0, word=normalize(e.target.value).trim();
      $$('.catalog tbody tr').forEach((row,j)=>{
        row.hidden=!normalize(nguon[j].slice(0,6).join(' ')).includes(word);
        if(!row.hidden) count++;
      });
      $('#result-count').textContent=count+'/12 nguồn';
      $('#empty').hidden=count>0;
    };
  }
  if(!report.open) report.showModal();
  report.scrollTop=0;
  $('[data-close]',report).focus({preventScroll:true});
}
function closeReport(){
  if(!report.open)return;
  if(viewer.open)closeViewer();
  report.close();
  $('#report-body').replaceChildren();
  trigger?.focus({preventScroll:true});
  trigger=null;
}
function syncHash(){
  const m=location.hash.match(/^#bai-([1-6])$/);
  if(m)renderReport(Number(m[1])-1);
  else if(report.open){
    closeReport();
    if(location.hash!==originHash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }
}
function leaveReport(){
  if(history.state?.openedHere) history.back();
  else {
    const backTo=originHash||'#du-an';
    history.replaceState(null,'',backTo);
    closeReport();
    document.getElementById(backTo.slice(1))?.scrollIntoView();
  }
}
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#bai-"]');
  if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&e.button===0){
    e.preventDefault();
    if(!report.open){
      if(!a.classList.contains('view-link'))trigger=a;
      originHash=location.hash;
      history.pushState({openedHere:true},'',a.hash);
    }else history.replaceState(history.state,'',a.hash);
    syncHash();
  }
  const btn=e.target.closest('[data-view]');
  if(btn){
    openViewer(+btn.dataset.view,Number(btn.dataset.slide||0));
    if(btn.classList.contains('magnify')&&innerWidth<=700){
      const image=$('img',stage);
      image?.decode().then(()=>{
        if(viewer.open&&stage.contains(image)&&!stage.classList.contains('big'))zoom.click();
      }).catch(()=>{});
    }
  }
});
window.addEventListener('hashchange',syncHash);
window.addEventListener('popstate',()=>{
  if(viewer.open)closeViewer();
  if(report.open&&!/^#bai-[1-6]$/.test(location.hash))syncHash();
});
syncHash();

// Thư viện ảnh và video. Các đường dẫn đều tương đối để trang chạy cả từ tệp cục bộ.
const zoom=$('#zoom');
function openViewer(i,n=0){
  $('video',report)?.pause();
  active=i;
  slide=n;
  const p=duAn[i], [file,cap]=p.media[n], isVideo=file.endsWith('.mp4');
  $('#viewer-title').textContent='Bài '+idNumber(i)+' · '+p.short;
  $('#save').href='./'+file;
  const save=$('#save');
  if(save.protocol==='file:'){
    save.removeAttribute('download');
    save.target='_blank';
    save.rel='noopener';
    save.setAttribute('aria-label','Mở tệp minh chứng trong thẻ mới');
    save.innerHTML=icon('external');
  }else save.download=file;
  zoom.hidden=isVideo;
  stage.classList.remove('big');
  stage.style.removeProperty('--zoom-width');
  stage.classList.toggle('strip',i===0);
  stage.classList.toggle('tall',i===5);
  viewer.classList.toggle('portrait-view',i===5);
  zoom.innerHTML=icon('zoom');
  zoom.setAttribute('aria-label','Phóng to ảnh');
  stage.innerHTML=isVideo?`<video controls playsinline aria-label="${cap}" poster="./video.webp" src="./${file}"></video>`:`<img alt="${cap}" src="./${file}">`;
  stage.scrollTop=stage.scrollLeft=0;
  const total=p.media.length;
  $('#prev').hidden=$('#next').hidden=total===1;
  $('#caption').innerHTML=`<small>${n+1} / ${total}</small> ${cap}${report.open?'':` <a class="view-link" href="#bai-${i+1}">Mở bài ${idNumber(i)} ↗</a>`}`;
  if(!viewer.open)viewer.showModal();
  $('#zoom').setAttribute('aria-pressed','false');
  if(isVideo)$('video',stage).play().catch(()=>{});
  const go=$('.view-link');
  if(go)go.onclick=()=>{
    closeViewer();
    trigger=$('#gallery .stretch[data-view="'+i+'"]');
  };
}
function closeViewer(){
  viewer.close();
  stage.replaceChildren();
}
function cycle(delta){
  let total=duAn[active].media.length;
  if(total>1)openViewer(active,(slide+total+delta)%total);
}
$('#next').onclick=()=>cycle(1);
$('#prev').onclick=()=>cycle(-1);
zoom.onclick=()=>{
  const photo=$('img',stage);
  if(!photo || !photo.naturalWidth)return;
  const current=photo.getBoundingClientRect().width;
  const enlarged=stage.classList.toggle('big');
  zoom.setAttribute('aria-pressed',enlarged);
  if(enlarged){
    const detailWidth=Math.max(1.55*current,Math.min(photo.naturalWidth,Math.max(900,2.3*current)));
    stage.style.setProperty('--zoom-width',Math.round(detailWidth)+'px');
  }else stage.style.removeProperty('--zoom-width');
  zoom.setAttribute('aria-label',enlarged?'Thu nhỏ ảnh':'Phóng to ảnh');
  zoom.innerHTML=icon(enlarged?'minus':'zoom');
  stage.scrollTop=0;
  stage.scrollLeft=0;
};
stage.onclick=e=>{if(e.target.matches('img'))zoom.click()};
addSwipe(stage,delta=>{if(!stage.classList.contains('big')&&!$('video',stage))cycle(delta)});
viewer.onkeydown=e=>{
 if(e.target.matches('video'))return;
 if(e.key==='ArrowRight')cycle(1);
 if(e.key==='ArrowLeft')cycle(-1);
};
[viewer,report].forEach(d=>{
 const quit=d===viewer?closeViewer:leaveReport;
 $('[data-close]',d).onclick=quit;
 d.addEventListener('cancel',e=>{e.preventDefault();quit()});
 d.addEventListener('click',e=>{
   if(e.target!==d)return;
   const r=d.getBoundingClientRect();
   if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)quit();
 });
});

// Menu nhỏ, mục đang xem và hiệu ứng xuất hiện khi cuộn
const nav=$('#menu'),toggle=$('.hamburger');
function showMenu(open){
  toggle.setAttribute('aria-expanded',open);
  toggle.setAttribute('aria-label',open?'Đóng trình đơn':'Mở trình đơn');
  toggle.innerHTML=icon(open?'close':'menu');
  nav.classList.toggle('visible',open);
}
toggle.onclick=()=>showMenu(!nav.classList.contains('visible'));
document.addEventListener('click',e=>{if(!e.composedPath().includes(toggle)&&nav.classList.contains('visible'))showMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('visible')){showMenu(false);toggle.focus()}});
const links=$$('a',nav), sections=links.map(a=>$(a.hash));
let scheduled=false;
function updateNav(){
  let current=0;
  sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<window.innerHeight*.29)current=i});
  if(scrollY+innerHeight>=document.documentElement.scrollHeight-3)current=links.length-1;
  links.forEach((a,i)=>i===current?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
  $('.back').hidden=scrollY<480;
  $('.topbar').classList.toggle('scrolled',scrollY>5);
  scheduled=false;
}
function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(updateNav)}}
addEventListener('scroll',schedule,{passive:true});
addEventListener('resize',schedule);
updateNav();
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const obs=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('in');obs.unobserve(entry.target)}
  }),{rootMargin:'0px 0px 60px 0px'});
  $$('.reveal').forEach(el=>{el.classList.add('ready');obs.observe(el)});
}
