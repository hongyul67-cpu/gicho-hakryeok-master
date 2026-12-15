/* 수업 슬라이드의 원고를 공유하고 다른 사례의 자료를 구분합니다. */
(() => {
  const root = 'https://hongyul67-cpu.github.io/gicho-hakryeok-master/';
  const names = ["국어 읽기 진단 기록", "영어 낱말 진단 카드", "수량 계산 진단지", "개인 취약 영역표", "단계별 재작성 지시문", "핵심 정보 수정 요약", "부품 표지 표현표", "요청문 두 문장", "단위 변환 재풀이 기록", "그래프 눈금 비교표", "개인 수준별 재풀이장", "새 안내문 요약·근거", "새 표지 해석 카드", "새 수량 문제 검산지", "표·문장 대조표", "전후 학습 비교표", "개인 전이 과제와 학습 인계 카드"];
  const units = ['level-check','retry-set','new-case'];
  const weeks = [5,6,5,1,1,6,8,8,8,8,7,2,10,3,11,14,9,10,17,4];
  const extras = {1:[1,12],4:[15],5:[12],8:[13],12:[7,13],14:[9],17:[14],18:[15],19:[4],20:[11,16,17]};
  window.LESSON.forEach((s,i)=>{
    const k=i+1, w=weeks[i], n=w<=4?0:w<=11?1:2;
    const targets=[];
    const add=(label,path)=>targets.push({label:'응용 · '+label,url:root+path});
    const page=w=>units[w<=4?0:w<=11?1:2]+'.html?w='+w;
    const num=w=>String(w).padStart(2,'0');
    s.materialId='basics-'+k;
    add(names[w-1]+' 유인물','handout/w'+num(w)+'.html');
    add('교사 시범과 짝 실습','handout/class-w'+num(w)+'.html#practice');
    add('쉬운 단계와 심화','handout/m'+(n+1)+'-plus.html');
    add('설명 자료와 함께 복습',page(w)+'#slides');
    add('직접 푸는 연습',page(w)+'#quick-'+w);
    add('과제 안내',page(w)+'#assignment');
    add('파일 과제 작성',page(w)+'#response-'+w);
    (extras[k]||[]).forEach(other=>add(names[other-1],page(other)+'#slides'));
    add('기초학력 진단','');
    add('교사용 과제 링크 만들기','과제만들기.html');
    s.materials=targets;
  });
  const params=new URLSearchParams(location.search);
  if(params.has('bp-slide')||params.has('bp-sheet'))openBoard();
})();
