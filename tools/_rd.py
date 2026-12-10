import io,re,sys
T={
'cult':("신도 12명 중 <b>한 명은 잠입한 기자!</b> 행동을 잘 보고 찾아라.",["이런 행동을 눈여겨봐라: 두리번거림 · 깜짝 놀람 · 혼자 늦게 절함 · 찰칵 · 기도 안 함 · 가방 만짐","<b>수상한 행동을 둘 이상</b> 하는 사람이 기자","<b>W A S D</b> 이동 · 가까이 가서 <b>클릭</b> 또는 <b>K</b> 로 지목","3판 · 3번 틀리면 실패"]),
'king':("황소파 골목을 따라 쳐들어가 보스 <b>\"황소\"</b>를 쓰러뜨려라!",["<b>W A S D</b> 이동 · <b>클릭</b> 또는 <b>K</b> 로 때리기","불량배 3대 · 중간보스 5대 · 보스 10대","바닥에 <b>빨간 표시</b>가 뜨면 맞기 전에 비켜라"]),
'magic':("마술사와 거울 분신이 <b>반대 방향</b>으로 같이 움직인다. 둘 다 마법진에 올라서라!",["<b>W A S D</b> 로 한 칸씩 · 앞이 막힌 쪽은 제자리","<b>금색 · 하늘색</b> 마법진에 동시에 서면 성공","총 4막 · <b>R</b> 다시 · <b>Z</b> 되돌리기 · <b>H</b> 힌트","시간 제한 없음 · 깨기만 해도 C"]),
'rapper':("막차 사이퍼! 마이크를 뺏고, 지키고, 승객 모두를 <b>내 팬</b>으로 만들어라.",["<b>W A S D</b> 로 맴돌다가 비트가 비는 순간(<b>GAP!</b>) <b>Space</b> 로 도약해 마이크를 낚아챈다","바닥 링이 줄어드는 박자에 맞춰 <b>점프·착지</b> → 승객이 팬이 된다. 래퍼에게 닿지 마라","호응도 <b>80%</b>가 되면 황금 원에서 <b>Space 길게 → 떼기</b> = 마이크 드롭!","마이크를 3번 뺏기면 실패 · 시간 제한 없음"]),
'wine':("와인 속 <b>다섯 가지 향</b>의 근원지를 모두 찾아라!",["공중의 <b>향기 기류</b>를 따라 걸으면 바람을 타고 빨라진다","오크 · 베리 · 흙내음 · 바닐라 · 스파이스","<b>잡향 구름</b>에 닿으면 코 감각을 잃는다 (3번이면 실패)","<b>W A S D</b> 이동"]),
}
CSSADD="{margin:0;max-width:460px;line-height:1.7;font-size:19px;font-weight:500;opacity:1;letter-spacing:-.2px}\nX .ov{font-family:'Noto Sans KR','Malgun Gothic','Apple SD Gothic Neo',system-ui,sans-serif;word-break:keep-all}\nX .ov h2{font-family:'Do Hyeon','Noto Sans KR',sans-serif;font-weight:400}\nX .ov b{font-weight:800;color:#fff3b0}\nX .ov p.lead{font-size:21px;font-weight:700;line-height:1.5}\nX .ov ul.rl{list-style:none;margin:4px 0 0;padding:0;text-align:left;max-width:460px;display:flex;flex-direction:column;gap:7px}\nX .ov ul.rl li{font-size:17px;font-weight:500;line-height:1.55;background:rgba(255,255,255,.08);border-radius:10px;padding:8px 12px}\nX .ov button{font-family:'Noto Sans KR','Malgun Gothic',sans-serif;font-weight:800}"
for k,(lead,lis) in T.items():
    p=f'minigames/t2_{k}.js';s=io.open(p,encoding='utf-8').read()
    m=re.search(r"(#mg\w+) \.ov p\{[^}]*\}",s);X=m.group(1)
    s=s.replace(m.group(0),X+" .ov p"+CSSADD.replace("X ",X+" "),1)
    m2=re.search(r"overlay\(`<h2>([^<]*게임)</h2>.*?</p>`,",s,re.S)
    html="overlay(`<h2>"+m2.group(1)+"</h2><p class=\"lead\">"+lead+"</p><ul class=\"rl\">"+"".join("<li>"+x+"</li>" for x in lis)+"</ul>`,"
    s=s.replace(m2.group(0),"rdFont();"+html,1)
    i=s.index("function overlay(");ls=s.rfind("\n",0,i)+1
    s=s[:ls]+"  function rdFont(){if(!document.getElementById('mgFontRd')){const l=document.createElement('link');l.id='mgFontRd';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@500;700;800&display=swap';document.head.appendChild(l)}}\n"+s[ls:]
    io.open(p,'w',encoding='utf-8',newline='\n').write(s)
print('ok')
