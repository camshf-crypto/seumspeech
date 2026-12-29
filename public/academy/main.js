const info={
consult:['1:1 입학 상담','아이의 현재 학년과 교육 목표를 바탕으로 적합한 교육 과정을 안내합니다.','현재 홈페이지 미리보기입니다. 실제 상담 신청 채널은 최종 확정 후 연결됩니다.'],
briefing:['입시 구술 설명회','초등부터 고등까지 학년별 구술 교육의 방향을 소개하는 설명회입니다.','설명회 일정 및 신청 링크는 확정 후 안내 예정입니다.'],
center:['센터 안내','세움영재원 마포 대흥역 센터의 상세 안내를 준비하고 있습니다.','주소, 운영시간, 방문 동선은 확정 후 이곳에 반영됩니다.'],
elementary:['초등부 · 초3~초6','생각의 이유를 설명하고 다양한 관점에서 질문을 바라보는 입시 구술 기초 교육입니다.','초등부 상세 커리큘럼 페이지는 다음 단계에서 제작합니다.'],
middle:['중등부 · 중1~중3','질문, 탐구, 검증, 표현을 통해 자신만의 생각을 구성하고 고입 구술에 연결합니다.','중등부 상세 커리큘럼 페이지는 다음 단계에서 제작합니다.'],
high:['고등부 · 고1~고3','탐구 활동의 깊이를 말로 설명하고 제시문 구술과 면접에 대비하는 과정입니다.','고등부 상세 커리큘럼 페이지는 다음 단계에서 제작합니다.'],
elements:['SEUM Elements','세움의 6대 입시 구술 역량과 행동 기반 성장 기준을 소개합니다.','세움 엘리먼츠 상세페이지는 다음 단계에서 원본 시안을 참고해 제작합니다.'],
sai:['SAI 입시 구술 역량검사','실제 말하기, 글쓰기, 자료 분석과 꼬리질문을 바탕으로 6대 입시 구술 역량의 강점과 보완점을 확인하는 검사입니다.','검사 문항 구성과 결과지, 가격, 예약 방법은 SAI 상세페이지 제작 시 확정합니다.']
};
const dialog=document.querySelector('#info-dialog');
document.querySelectorAll('[data-dialog]').forEach(el=>el.addEventListener('click',()=>{const data=info[el.dataset.dialog];document.querySelector('#dialog-title').textContent=data[0];document.querySelector('#dialog-copy').textContent=data[1];document.querySelector('#dialog-detail').textContent=data[2];dialog.showModal();}));
document.querySelectorAll('.close-modal,.close-button').forEach(el=>el.addEventListener('click',()=>dialog.close()));
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
const toggle=document.querySelector('.menu-toggle'),menu=document.querySelector('#navigation'),dropdowns=[...document.querySelectorAll('.dropdown')];
function closeDropdowns(except=null){dropdowns.forEach(d=>{if(d!==except){d.classList.remove('open');d.querySelector('.program-trigger')?.setAttribute('aria-expanded','false');}});}
toggle.addEventListener('click',()=>{const open=menu.classList.toggle('active');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기');if(!open)closeDropdowns();});
dropdowns.forEach(d=>{const button=d.querySelector('.program-trigger');button.addEventListener('click',()=>{const open=!d.classList.contains('open');closeDropdowns(d);d.classList.toggle('open',open);button.setAttribute('aria-expanded',String(open));});});
menu.querySelectorAll('a').forEach(el=>el.addEventListener('click',()=>{menu.classList.remove('active');closeDropdowns();toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','메뉴 열기');}));
document.addEventListener('click',e=>{if(!dropdowns.some(d=>d.contains(e.target)))closeDropdowns();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeDropdowns();menu.classList.remove('active');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','메뉴 열기');}});
