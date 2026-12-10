import io,re
p='minigames/t2_rapper.js';s=io.open(p,encoding='utf-8').read()
SVG='''<svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs>
<radialGradient id="rg1" cx="50%" cy="46%" r="70%"><stop offset="0" stop-color="#2a1a44"/><stop offset=".6" stop-color="#120a22"/><stop offset="1" stop-color="#05030a"/></radialGradient>
<linearGradient id="rg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1226"/><stop offset="1" stop-color="#0a0612"/></linearGradient>
<filter id="rgl" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="rgs"><feGaussianBlur stdDeviation="2"/></filter>
<radialGradient id="rvig" cx="50%" cy="50%" r="75%"><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".85"/></radialGradient></defs>
<rect width="800" height="600" fill="url(#rg1)"/>
<!-- 객차 안쪽: 좌우 벽 · 천장 · 바닥 (소실점 400,250) -->
<polygon points="0,0 800,0 560,190 240,190" fill="#0e0a18"/>
<polygon points="0,600 800,600 560,330 240,330" fill="#0b0712"/>
<polygon points="0,0 240,190 240,330 0,600" fill="url(#rg2)"/>
<polygon points="800,0 560,190 560,330 800,600" fill="url(#rg2)"/>
<rect x="240" y="190" width="320" height="140" fill="#0a0612"/>
<g stroke="#3a2a58" stroke-width="1.5" opacity=".6"><line x1="0" y1="0" x2="240" y2="190"/><line x1="800" y1="0" x2="560" y2="190"/><line x1="0" y1="600" x2="240" y2="330"/><line x1="800" y1="600" x2="560" y2="330"/><line x1="240" y1="190" x2="560" y2="190"/><line x1="240" y1="330" x2="560" y2="330"/></g>
<!-- 바닥 줄 -->
<g stroke="#2a1c44" stroke-width="1.2" opacity=".7"><line x1="400" y1="330" x2="400" y2="600"/><line x1="320" y1="330" x2="180" y2="600"/><line x1="480" y1="330" x2="620" y2="600"/><line x1="260" y1="360" x2="540" y2="360"/><line x1="230" y1="420" x2="570" y2="420"/><line x1="170" y1="510" x2="630" y2="510"/></g>
<!-- 창문 네온 -->
<g filter="url(#rgl)"><polygon points="40,90 130,150 130,300 40,380" fill="none" stroke="#9a4aff" stroke-width="3"/><polygon points="160,168 215,205 215,300 160,340" fill="none" stroke="#9a4aff" stroke-width="2.5" opacity=".8"/>
<polygon points="760,90 670,150 670,300 760,380" fill="none" stroke="#ff4aa0" stroke-width="3"/><polygon points="640,168 585,205 585,300 640,340" fill="none" stroke="#ff4aa0" stroke-width="2.5" opacity=".8"/></g>
<!-- 천장 형광등 -->
<g fill="#cfe8ff" opacity=".8"><polygon points="330,30 470,30 450,60 350,60" opacity=".35"/><rect x="372" y="150" width="56" height="5" opacity=".7"/><rect x="386" y="178" width="28" height="3" opacity=".5"/></g>
<!-- 네온 간판 LAST TRAIN -->
<g transform="rotate(-6 640 70)" filter="url(#rgl)"><text x="640" y="82" text-anchor="middle" font-family="Do Hyeon,Impact,sans-serif" font-size="58" fill="#ffb42a" stroke="#ff8a1a" stroke-width="2" letter-spacing="3">LAST TRAIN</text></g>
<!-- 그래피티 -->
<g transform="rotate(-8 720 330)" filter="url(#rgl)" opacity=".95"><text x="715" y="316" text-anchor="middle" font-family="Do Hyeon,Impact,sans-serif" font-size="46" fill="#b86aff" stroke="#6a2ac0" stroke-width="2">RAP</text><text x="715" y="362" text-anchor="middle" font-family="Do Hyeon,Impact,sans-serif" font-size="40" fill="#b86aff" stroke="#6a2ac0" stroke-width="2">CYPHER</text></g>
<g transform="rotate(7 90 450)" opacity=".7" filter="url(#rgl)"><text x="90" y="450" text-anchor="middle" font-family="Do Hyeon,Impact,sans-serif" font-size="40" fill="#2ad8ff">FLOW</text></g>
<!-- 중앙 무대 + 붐박스 + 마이크 -->
<ellipse cx="400" cy="470" rx="190" ry="40" fill="none" stroke="#ffc83a" stroke-width="3" opacity=".7" filter="url(#rgl)"/><ellipse cx="400" cy="470" rx="130" ry="26" fill="none" stroke="#ffc83a" stroke-width="2.5" opacity=".9" filter="url(#rgl)"/><ellipse cx="400" cy="470" rx="70" ry="14" fill="#ffc83a" opacity=".25"/>
<polygon points="300,440 500,440 540,480 260,480" fill="#1a1230" stroke="#3a2a58"/><rect x="260" y="480" width="280" height="22" fill="#100a20" stroke="#3a2a58"/>
<g><rect x="440" y="395" width="64" height="40" rx="5" fill="#241a38" stroke="#ffc83a" stroke-width="2"/><circle cx="458" cy="416" r="11" fill="none" stroke="#ffc83a" stroke-width="2"/><circle cx="486" cy="416" r="11" fill="none" stroke="#ffc83a" stroke-width="2"/><rect x="460" y="399" width="24" height="6" fill="#ffc83a" opacity=".6"/></g>
<g stroke="#8a8aa0" stroke-width="3"><line x1="400" y1="440" x2="400" y2="330"/></g><ellipse cx="400" cy="318" rx="11" ry="14" fill="#c8c8d8"/><ellipse cx="400" cy="318" rx="14" ry="17" fill="none" stroke="#ffc83a" stroke-width="1.5" opacity=".6" filter="url(#rgl)"/>
<!-- 후드 실루엣 래퍼들 (눈이 빛난다) -->
<g fill="#07050c" stroke="#1c1430" stroke-width="2">
<path d="M575,360 q-4,-60 36,-62 q40,2 36,62 l8,110 h-90z"/><path d="M165,372 q-4,-56 34,-58 q38,2 34,58 l8,100 h-86z"/><path d="M485,330 q-3,-40 24,-42 q27,2 24,42 l6,70 h-60z"/><path d="M262,336 q-3,-40 24,-42 q27,2 24,42 l6,70 h-60z"/></g>
<g fill="#ffd23a" filter="url(#rgl)"><ellipse cx="601" cy="332" rx="4.5" ry="2.4"/><ellipse cx="623" cy="332" rx="4.5" ry="2.4"/><ellipse cx="190" cy="346" rx="4" ry="2.2"/><ellipse cx="210" cy="346" rx="4" ry="2.2"/></g>
<!-- 캡·헤드폰 -->
<g fill="#1c1430" stroke="#4a3a70" stroke-width="2"><path d="M570,310 q42,-34 84,0 l-2,8 h-80z"/><rect x="640" y="316" width="34" height="7" rx="3"/><path d="M158,322 q38,-30 76,0 l-2,8 h-72z"/></g>
<g fill="none" stroke="#ff4aa0" stroke-width="4" filter="url(#rgl)"><path d="M497,304 q10,-18 24,-18 q14,0 24,18"/><path d="M278,310 q10,-18 24,-18 q14,0 24,18"/></g>
<!-- 바닥 링들 -->
<g fill="none" stroke="#ff8a3a" stroke-width="2" opacity=".6"><ellipse cx="170" cy="540" rx="70" ry="14"/><ellipse cx="640" cy="545" rx="80" ry="16"/><ellipse cx="300" cy="400" rx="36" ry="7"/></g>
<rect width="800" height="600" fill="url(#rvig)"/></svg>'''
INTRO='<div class="ihd"><span class="tag">LAST TRAIN CYPHER</span><h2>🎤 래퍼 게임</h2></div><p class="lead">막차 사이퍼! 마이크를 뺏고, 지키고, 승객 모두를 <b>내 팬</b>으로 만들어라.</p><ul class="rl"><li><i>1</i><span><b>W A S D</b> 로 맴돌다가 비트가 비는 순간(<b>GAP!</b>) <b>Space</b> 로 도약해 마이크를 낚아챈다</span></li><li><i>2</i><span>바닥 링이 줄어드는 박자에 맞춰 <b>점프·착지</b> → 승객이 팬이 된다. 래퍼에게 닿지 마라</span></li><li><i>3</i><span>호응도 <b>80%</b>가 되면 황금 원에서 <b>Space 길게 → 떼기</b> = 마이크 드롭!</span></li><li class="w"><i>!</i><span>마이크를 3번 뺏기면 실패 · 시간 제한 없음</span></li></ul>'
m=re.search(r"rdFont\(\);overlay\(`<h2>🎤 래퍼 게임</h2>.*?</ul>`,",s,re.S);assert m
s=s.replace(m.group(0),"rdFont();overlay(`<div class=\"ibgw\">"+SVG.replace('`','')+"</div><div class=\"ic\">"+INTRO+"</div>`,",1)
CSS='''#mgRap .ov{overflow-y:auto}
#mgRap .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#05030a}
#mgRap .ibg{position:absolute;inset:0;width:100%;height:100%}
#mgRap .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:12px;width:100%;max-width:520px;margin:auto;padding:22px 18px 6px;border-radius:22px;background:linear-gradient(180deg,rgba(10,6,20,.55),rgba(10,6,20,.78));backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);border:1px solid rgba(255,200,60,.28);box-shadow:0 0 38px rgba(154,74,255,.28),inset 0 0 30px rgba(0,0,0,.4)}
#mgRap .ihd{display:flex;flex-direction:column;align-items:center;gap:2px}
#mgRap .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:#ff4aa0;text-shadow:0 0 10px #ff4aa0}
#mgRap .ic h2{font-size:44px;line-height:1.1;color:#ffd23f;text-shadow:0 0 14px rgba(255,180,40,.75),0 3px 0 #7a4a08}
#mgRap .ic p.lead{font-size:20px;text-shadow:0 2px 6px #000}
#mgRap .ic ul.rl{width:100%;gap:8px}
#mgRap .ic ul.rl li{display:flex;gap:12px;align-items:center;background:rgba(18,10,34,.72);border:1px solid rgba(255,255,255,.12);border-left:4px solid #ffc83a;border-radius:12px;padding:10px 12px;font-size:17px;line-height:1.5;text-shadow:0 1px 3px #000}
#mgRap .ic ul.rl li.w{border-left-color:#ff4aa0}
#mgRap .ic ul.rl li i{flex:0 0 auto;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:16px;color:#1a0e04;background:linear-gradient(135deg,#ffe36a,#ff9a2a);box-shadow:0 0 12px rgba(255,180,40,.7)}
#mgRap .ic ul.rl li.w i{background:linear-gradient(135deg,#ff8ac8,#ff2a8a);color:#fff;box-shadow:0 0 12px rgba(255,42,138,.7)}
#mgRap .ov button{position:relative;z-index:2;margin:8px 0 6px;font-size:22px;padding:14px 40px;border-radius:14px;background:linear-gradient(90deg,#ff2a8a,#ff9a2a);color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.35);box-shadow:0 0 22px rgba(255,42,138,.6),0 4px 0 #8a1a4a;animation:ibt 1.6s ease-in-out infinite}
@keyframes ibt{50%{transform:scale(1.045);box-shadow:0 0 34px rgba(255,42,138,.9),0 4px 0 #8a1a4a}}
@media (max-width:480px){#mgRap .ic h2{font-size:36px}#mgRap .ic ul.rl li{font-size:16px}}
'''
s=s.replace("#mgRap .ov .k{",CSS+"#mgRap .ov .k{",1)
io.open(p,'w',encoding='utf-8',newline='\n').write(s)
print('ok')
