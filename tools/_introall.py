import io,re
HEAD='''<svg class="ibg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style="overflow:hidden" xmlns="http://www.w3.org/2000/svg"><defs>
<filter id="igl" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="igs" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
<radialGradient id="ivg" cx="50%" cy="50%" r="75%"><stop offset=".35" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".88"/></radialGradient>
<radialGradient id="ibg1" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="BG1"/><stop offset=".65" stop-color="BG2"/><stop offset="1" stop-color="#040208"/></radialGradient></defs>
<rect width="800" height="600" fill="url(#ibg1)"/>'''
TAIL='<rect width="800" height="600" fill="url(#ivg)"/></svg>'
def corridor(w1,w2,fl,line):
    return f'''<polygon points="0,0 800,0 560,190 240,190" fill="{w2}"/><polygon points="0,600 800,600 560,330 240,330" fill="{fl}"/><polygon points="0,0 240,190 240,330 0,600" fill="{w1}"/><polygon points="800,0 560,190 560,330 800,600" fill="{w1}"/><rect x="240" y="190" width="320" height="140" fill="{w2}"/>
<g stroke="{line}" stroke-width="1.5" opacity=".6"><line x1="0" y1="0" x2="240" y2="190"/><line x1="800" y1="0" x2="560" y2="190"/><line x1="0" y1="600" x2="240" y2="330"/><line x1="800" y1="600" x2="560" y2="330"/><line x1="240" y1="190" x2="560" y2="190"/><line x1="240" y1="330" x2="560" y2="330"/><line x1="400" y1="330" x2="400" y2="600"/><line x1="320" y1="330" x2="180" y2="600"/><line x1="480" y1="330" x2="620" y2="600"/><line x1="260" y1="380" x2="540" y2="380"/><line x1="220" y1="450" x2="580" y2="450"/><line x1="160" y1="540" x2="640" y2="540"/></g>'''
def eyes(pts,c):
    return '<g fill="%s" filter="url(#igl)">'%c+''.join(f'<ellipse cx="{x}" cy="{y}" rx="4.5" ry="2.4"/><ellipse cx="{x+20}" cy="{y}" rx="4.5" ry="2.4"/>' for x,y in pts)+'</g>'
def body(x,y,w,h,fill='#07050c',st='#1c1430'):
    return f'<path d="M{x},{y+h} q-6,-{h*.55:.0f} {w*.12:.0f},-{h*.7:.0f} q{w*.38:.0f},-{h*.1:.0f} {w*.76:.0f},0 q{w*.18:.0f},{h*.15:.0f} {w*.12:.0f},{h*.7:.0f}z" fill="{fill}" stroke="{st}" stroke-width="2"/>'
def torch(x,y,c1='#ff8a1a',c2='#ffd23a'):
    return f'<rect x="{x-4}" y="{y}" width="8" height="46" fill="#3a2a18"/><g filter="url(#igl)"><ellipse cx="{x}" cy="{y-8}" rx="13" ry="22" fill="{c1}"/><ellipse cx="{x}" cy="{y-4}" rx="7" ry="14" fill="{c2}"/></g><circle cx="{x}" cy="{y-8}" r="70" fill="{c1}" opacity=".12" filter="url(#igs)"/>'
S={}
S['arch']=('#3a2a14','#120a04',corridor('#241a0e','#160e06','#1a1208','#6a4a22')+'''
<g fill="#3a2a14" opacity=".9"><rect x="20" y="130" width="14" height="10"/><rect x="40" y="150" width="14" height="10"/><rect x="20" y="170" width="14" height="10"/><rect x="40" y="190" width="14" height="10"/><rect x="766" y="130" width="14" height="10"/><rect x="746" y="150" width="14" height="10"/><rect x="766" y="170" width="14" height="10"/><rect x="746" y="190" width="14" height="10"/></g>
<g stroke="#c8a040" stroke-width="2.5" fill="none" opacity=".55" filter="url(#igl)"><path d="M70,230 h30 m-15,0 v24 m-15,-12 h30"/><circle cx="130" cy="240" r="10"/><path d="M60,300 l18,-18 l18,18 z"/><path d="M730,230 h-30 m15,0 v24 m15,-12 h-30"/><circle cx="670" cy="240" r="10"/><path d="M740,300 l-18,-18 l-18,18 z"/></g>
<rect x="352" y="196" width="96" height="130" fill="#ffe9a0" opacity=".55" filter="url(#igs)"/><rect x="368" y="206" width="64" height="116" fill="#fff4c8" opacity=".5"/>
'''+torch(110,260)+torch(690,260)+'''
<polygon points="400,300 440,350 400,420 360,350" fill="#38ffa8" opacity=".9" filter="url(#igl)"/><polygon points="400,312 426,350 400,400 374,350" fill="#b8ffe0" opacity=".8"/><rect x="368" y="420" width="64" height="40" fill="#2a1e0e" stroke="#8a6a30" stroke-width="2"/><ellipse cx="400" cy="470" rx="180" ry="30" fill="none" stroke="#38ffa8" stroke-width="2.5" opacity=".6" filter="url(#igl)"/>
<g fill="#08060a" stroke="#2a2018" stroke-width="2"><rect x="160" y="400" width="44" height="140" rx="16"/><rect x="600" y="400" width="44" height="140" rx="16"/><rect x="256" y="340" width="30" height="90" rx="12"/><rect x="520" y="340" width="30" height="90" rx="12"/></g>'''+eyes([(166,430),(606,430)],'#7affd0')+eyes([(256,364),(520,364)],'#7affd0')+'<g fill="#3a2a14"><polygon points="90,590 130,540 170,590"/><polygon points="640,590 690,530 740,590"/></g>')
S['king']=('#3a1018','#0c0408',corridor('#1c0c12','#100609','#0e0608','#5a2a38')+'''
<g stroke="#3a1a22" stroke-width="2" opacity=".8"><line x1="20" y1="60" x2="220" y2="170"/><line x1="10" y1="120" x2="230" y2="240"/><line x1="10" y1="190" x2="235" y2="310"/><line x1="780" y1="60" x2="580" y2="170"/><line x1="790" y1="120" x2="570" y2="240"/><line x1="790" y1="190" x2="565" y2="310"/></g>
<g transform="rotate(-5 650 90)" filter="url(#igl)"><text x="650" y="100" text-anchor="middle" font-family="Do Hyeon,Impact,sans-serif" font-size="64" fill="#ff3a3a" stroke="#ff7a3a" stroke-width="2" letter-spacing="4">BULL</text></g>
<g filter="url(#igl)" transform="rotate(7 110 380)" opacity=".85"><text x="110" y="390" text-anchor="middle" font-family="Do Hyeon,Impact,sans-serif" font-size="46" fill="#ffd23a">TURF</text></g>
<g stroke="#8a8a9a" stroke-width="3" fill="none"><rect x="300" y="200" width="200" height="130"/><line x1="340" y1="200" x2="340" y2="330"/><line x1="380" y1="200" x2="380" y2="330"/><line x1="420" y1="200" x2="420" y2="330"/><line x1="460" y1="200" x2="460" y2="330"/></g>
<polygon points="330,0 470,0 560,540 240,540" fill="#ffb84a" opacity=".07"/><circle cx="400" cy="20" r="60" fill="#ffb84a" opacity=".25" filter="url(#igs)"/>
<polygon points="380,260 420,260 440,300 360,300" fill="#ffd23a" opacity=".8" filter="url(#igl)"/><rect x="368" y="300" width="64" height="8" fill="#c89a20"/>
<ellipse cx="400" cy="500" rx="150" ry="26" fill="none" stroke="#ff3a3a" stroke-width="3" opacity=".6" filter="url(#igl)"/>
<g fill="#07050c" stroke="#2a1018" stroke-width="2"><path d="M130,500 q-8,-90 40,-92 q48,2 40,92z"/><path d="M590,505 q-8,-100 46,-102 q52,2 46,102z"/><path d="M270,420 q-5,-50 28,-52 q33,2 28,52z"/><path d="M490,420 q-5,-50 28,-52 q33,2 28,52z"/></g>'''+eyes([(150,440),(612,435),(272,394),(494,394)],'#ff3a3a')+'<g fill="#1a1018" stroke="#3a2028" stroke-width="2"><rect x="80" y="520" width="40" height="50" rx="4"/><rect x="700" y="515" width="44" height="56" rx="4"/></g>')
S['cult']=('#2a1048','#08040e',corridor('#130a22','#0a0614','#0a0610','#3a2a5a')+'''
<g filter="url(#igl)"><path d="M60,260 v-90 q40,-60 80,0 v90z" fill="#7a3aff" opacity=".35" stroke="#b88aff" stroke-width="3"/><path d="M660,260 v-90 q40,-60 80,0 v90z" fill="#7a3aff" opacity=".35" stroke="#b88aff" stroke-width="3"/><path d="M340,200 v-70 q60,-80 120,0 v70z" fill="#b83aff" opacity=".3" stroke="#d8aaff" stroke-width="3"/></g>
<ellipse cx="400" cy="470" rx="200" ry="42" fill="none" stroke="#b86aff" stroke-width="3" opacity=".8" filter="url(#igl)"/><ellipse cx="400" cy="470" rx="150" ry="30" fill="#7a3aff" opacity=".18"/>
<polygon points="400,425 428,490 360,448 440,448 372,490" fill="none" stroke="#e0b8ff" stroke-width="2.5" opacity=".85" filter="url(#igl)"/>
<g>'''+''.join(f'<rect x="{x-3}" y="{y}" width="6" height="22" fill="#e8dcc8"/><ellipse cx="{x}" cy="{y-8}" rx="5" ry="10" fill="#ffb84a" filter="url(#igl)"/>' for x,y in [(190,520),(230,545),(570,545),(610,520),(130,560),(670,560)])+'''</g>
<g fill="#06040a" stroke="#241a3a" stroke-width="2"><path d="M110,470 q-6,-80 40,-82 q46,2 40,82z"/><path d="M610,470 q-6,-80 40,-82 q46,2 40,82z"/><path d="M260,400 q-5,-52 28,-54 q33,2 28,54z"/><path d="M484,400 q-5,-52 28,-54 q33,2 28,54z"/><path d="M365,360 q-4,-40 22,-42 q26,2 22,42z"/></g>'''+eyes([(130,420),(630,420),(264,372),(488,372)],'#d8a8ff')+'<circle cx="400" cy="332" r="6" fill="#fff" filter="url(#igl)"/><g stroke="#fff" stroke-width="1.5" opacity=".7"><line x1="400" y1="318" x2="400" y2="346"/><line x1="386" y1="332" x2="414" y2="332"/></g>')
S['wine']=('#4a1020','#0e0408',corridor('#1e0a10','#12060a','#100508','#5a2a30')+'''
<g fill="#2a140c" stroke="#6a3a22" stroke-width="3">'''+''.join(f'<ellipse cx="{x}" cy="{y}" rx="52" ry="62"/><line x1="{x-52}" y1="{y-20}" x2="{x+52}" y2="{y-20}"/><line x1="{x-52}" y1="{y+20}" x2="{x+52}" y2="{y+20}"/>' for x,y in [(70,400),(70,260),(730,400),(730,260)])+'''</g>
<g filter="url(#igl)" fill="none" stroke-width="5" stroke-linecap="round" opacity=".85"><path d="M120,200 C220,120 260,320 400,330" stroke="#c8782a"/><path d="M680,180 C560,120 540,320 400,330" stroke="#e8304a"/><path d="M150,470 C260,540 300,380 400,350" stroke="#5ac86a"/><path d="M650,480 C540,540 500,380 400,350" stroke="#ffe8b0"/><path d="M400,120 C330,200 480,260 400,330" stroke="#ff8a2a"/></g>
<g filter="url(#igl)"><path d="M360,350 q-8,60 40,64 q48,-4 40,-64z" fill="#8a0a24" opacity=".85" stroke="#ffb0c0" stroke-width="3"/><line x1="400" y1="414" x2="400" y2="470" stroke="#ffb0c0" stroke-width="4"/><ellipse cx="400" cy="474" rx="30" ry="6" fill="none" stroke="#ffb0c0" stroke-width="3"/></g>
<circle cx="400" cy="340" r="90" fill="#ff4a6a" opacity=".16" filter="url(#igs)"/>
<g fill="#6a3a22"><rect x="300" y="120" width="12" height="60" rx="5"/><rect x="330" y="124" width="12" height="56" rx="5"/><rect x="460" y="120" width="12" height="60" rx="5"/><rect x="490" y="124" width="12" height="56" rx="5"/></g>''')
S['cook']=('#4a2008','#0e0604',corridor('#201008','#140a06','#120a06','#5a3a22')+'''
<g fill="#1a0e08" stroke="#5a3a22" stroke-width="3"><path d="M250,330 v-80 q50,-70 100,0 v80z"/><path d="M450,330 v-80 q50,-70 100,0 v80z"/></g><g filter="url(#igl)"><ellipse cx="300" cy="310" rx="34" ry="30" fill="#ff7a1a" opacity=".9"/><ellipse cx="500" cy="310" rx="34" ry="30" fill="#ff7a1a" opacity=".9"/><ellipse cx="300" cy="316" rx="18" ry="18" fill="#ffd23a"/><ellipse cx="500" cy="316" rx="18" ry="18" fill="#ffd23a"/></g>
<g stroke="#8a8a9a" stroke-width="3"><line x1="60" y1="60" x2="60" y2="200"/><line x1="740" y1="60" x2="740" y2="200"/></g><g fill="#2a2a34" stroke="#6a6a7a" stroke-width="2"><ellipse cx="60" cy="214" rx="38" ry="22"/><ellipse cx="740" cy="214" rx="38" ry="22"/></g>
'''+''.join(f'<ellipse cx="{x}" cy="{y}" rx="{r}" ry="{r*.3:.0f}" fill="#1a0e08" stroke="#6a4a2a" stroke-width="2.5"/><g filter="url(#igl)"><ellipse cx="{x}" cy="{y-8}" rx="{r*.5:.0f}" ry="{r*.7:.0f}" fill="{c}" opacity="{o}"/></g>' for x,y,r,c,o in [(130,470,50,'#ff8a1a','.95'),(260,540,56,'#ff8a1a','.95'),(400,490,60,'#ffd23a','1'),(540,545,56,'#5a3a22','.35'),(670,470,50,'#ff8a1a','.9'),(190,400,34,'#5a3a22','.3'),(610,400,34,'#ff8a1a','.8')])+'''
<g fill="#cfcfe0" opacity=".16" filter="url(#igs)"><ellipse cx="170" cy="330" rx="50" ry="70"/><ellipse cx="640" cy="320" rx="50" ry="70"/></g>'''+eyes([(150,310),(620,300)],'#e8f0ff'))
S['barista']=('#4a2a12','#0e0804',corridor('#22140a','#160c06','#120a06','#5a3a22')+'''
<g filter="url(#igl)"><circle cx="400" cy="290" r="118" fill="#2a1a10" stroke="#e8a050" stroke-width="5"/><circle cx="400" cy="290" r="90" fill="#7a3a12" opacity=".75"/></g><circle cx="400" cy="290" r="150" fill="#ff8a2a" opacity=".16" filter="url(#igs)"/>
<g fill="#c88a50" stroke="#5a3a1a" stroke-width="2"><ellipse cx="370" cy="270" rx="13" ry="8" transform="rotate(25 370 270)"/><ellipse cx="410" cy="300" rx="13" ry="8" transform="rotate(-30 410 300)"/><ellipse cx="385" cy="320" rx="13" ry="8" transform="rotate(60 385 320)"/><ellipse cx="428" cy="262" rx="13" ry="8" transform="rotate(10 428 262)"/></g><g stroke="#2a1a10" stroke-width="2.5"><line x1="360" y1="270" x2="380" y2="270"/><line x1="400" y1="300" x2="420" y2="300"/></g>
<rect x="372" y="150" width="56" height="36" fill="#3a2418" stroke="#e8a050" stroke-width="3"/><rect x="392" y="408" width="16" height="40" fill="#3a2418"/><polygon points="340,200 460,200 430,172 370,172" fill="#3a2418" stroke="#e8a050" stroke-width="2"/>
<g fill="#cfcfe0" opacity=".2" filter="url(#igs)"><ellipse cx="300" cy="170" rx="30" ry="60"/><ellipse cx="500" cy="160" rx="30" ry="60"/></g>
<g fill="#6a4a2a" stroke="#3a2a14" stroke-width="2"><path d="M70,540 q10,-60 60,-60 q50,0 60,60z"/><path d="M610,545 q10,-64 66,-64 q56,0 66,64z"/><path d="M230,560 q8,-40 40,-40 q32,0 40,40z"/></g>
<g stroke="#ffd070" stroke-width="2" fill="none" opacity=".8"><path d="M0,40 Q200,100 400,40 T800,40"/></g><g fill="#ffd070" filter="url(#igl)">'''+''.join(f'<circle cx="{x}" cy="{y}" r="6"/>' for x,y in [(60,64),(160,84),(260,84),(360,60),(460,60),(560,84),(660,84),(750,64)])+'''</g>
<g fill="#f4e8d8" stroke="#8a6a4a" stroke-width="2"><path d="M60,430 h46 v26 q0,16 -23,16 q-23,0 -23,-16z"/><path d="M690,420 h46 v26 q0,16 -23,16 q-23,0 -23,-16z"/></g><g fill="#cfcfe0" opacity=".3"><path d="M80,420 q-8,-14 4,-24 q8,-10 0,-22" stroke="#cfcfe0" stroke-width="3" fill="none"/></g>''')
S['magic']=('#2a1a4a','#08040e','''<polygon points="0,600 800,600 800,420 0,420" fill="#2a1a10"/><g stroke="#4a2a18" stroke-width="2"><line x1="0" y1="470" x2="800" y2="470"/><line x1="0" y1="530" x2="800" y2="530"/><line x1="200" y1="420" x2="60" y2="600"/><line x1="400" y1="420" x2="400" y2="600"/><line x1="600" y1="420" x2="740" y2="600"/></g>
<polygon points="0,0 250,0 200,200 120,420 0,420" fill="#6a0e2a"/><polygon points="800,0 550,0 600,200 680,420 800,420" fill="#6a0e2a"/><g stroke="#3a0618" stroke-width="3" opacity=".7"><path d="M40,0 q20,200 -10,420"/><path d="M100,0 q30,200 0,420"/><path d="M160,0 q30,200 10,420"/><path d="M760,0 q-20,200 10,420"/><path d="M700,0 q-30,200 0,420"/><path d="M640,0 q-30,200 -10,420"/></g>
<polygon points="330,0 470,0 640,450 160,450" fill="#fff4c8" opacity=".09"/><polygon points="120,0 200,0 330,450 150,450" fill="#7ad8ff" opacity=".07"/><polygon points="600,0 680,0 650,450 470,450" fill="#ffd23a" opacity=".07"/>
<g filter="url(#igl)"><rect x="470" y="170" width="170" height="250" rx="14" fill="#2a2a5a" opacity=".7" stroke="#ffd23a" stroke-width="8"/><rect x="486" y="186" width="138" height="218" rx="6" fill="#7ad8ff" opacity=".28"/></g>
<g filter="url(#igl)"><ellipse cx="250" cy="470" rx="110" ry="22" fill="none" stroke="#ffd23a" stroke-width="3"/><ellipse cx="555" cy="470" rx="110" ry="22" fill="none" stroke="#7ad8ff" stroke-width="3"/></g>
<g fill="#0a0612" stroke="#3a2a5a" stroke-width="2"><rect x="214" y="330" width="72" height="12" rx="4"/><rect x="226" y="268" width="48" height="64" rx="5"/></g><rect x="226" y="316" width="48" height="10" fill="#ff2a5a"/><path d="M200,560 q50,-120 100,0z" fill="#0a0612" stroke="#3a2a5a" stroke-width="2"/><circle cx="250" cy="430" r="22" fill="#0a0612" stroke="#3a2a5a" stroke-width="2"/><line x1="296" y1="470" x2="340" y2="430" stroke="#ffd23a" stroke-width="4"/>
<g fill="#fff4c8" filter="url(#igl)">'''+''.join(f'<polygon points="{x},{y-9} {x+3},{y-3} {x+9},{y} {x+3},{y+3} {x},{y+9} {x-3},{y+3} {x-9},{y} {x-3},{y-3}"/>' for x,y in [(380,120),(430,200),(330,250),(690,100),(90,120),(720,300),(300,90)])+'</g>')
S['acrobat']=('#4a1018','#0c0408','''<g>'''+''.join(f'<polygon points="400,40 {x},{y} {x+100},{y}" fill="{c}"/>' for x,y,c in [(-120,420,'#8a1a2a'),(-20,420,'#f0e0c0'),(80,420,'#8a1a2a'),(180,420,'#f0e0c0'),(280,420,'#8a1a2a'),(380,420,'#f0e0c0'),(480,420,'#8a1a2a'),(580,420,'#f0e0c0'),(680,420,'#8a1a2a'),(780,420,'#f0e0c0')])+'''</g>
<rect width="800" height="600" fill="#0c0408" opacity=".45"/>
<polygon points="0,420 800,420 800,600 0,600" fill="#1a0a10"/><ellipse cx="400" cy="520" rx="420" ry="60" fill="#3a1018" opacity=".8"/>
<g filter="url(#igl)"><polygon points="370,60 385,34 400,56 415,34 430,60 430,76 370,76" fill="#ffd23a" stroke="#fff3b0" stroke-width="2"/></g><circle cx="400" cy="60" r="70" fill="#ffd23a" opacity=".22" filter="url(#igs)"/>
<polygon points="330,0 470,0 600,470 200,470" fill="#fff4c8" opacity=".08"/><polygon points="80,0 160,0 360,470 130,470" fill="#ff8a8a" opacity=".07"/><polygon points="640,0 720,0 680,470 460,470" fill="#7ad8ff" opacity=".07"/>
<g stroke="#e8d8b0" stroke-width="3" fill="none"><line x1="180" y1="30" x2="180" y2="200"/><line x1="240" y1="30" x2="240" y2="200"/><line x1="560" y1="70" x2="560" y2="260"/><line x1="620" y1="70" x2="620" y2="260"/><line x1="330" y1="110" x2="330" y2="320"/><line x1="470" y1="110" x2="470" y2="320"/></g>
<g filter="url(#igl)" stroke="#ffd23a" stroke-width="7" stroke-linecap="round"><line x1="168" y1="200" x2="252" y2="200"/><line x1="548" y1="260" x2="632" y2="260"/><line x1="318" y1="320" x2="482" y2="320"/></g>
<g fill="#0a0408" stroke="#2a1018" stroke-width="2"><circle cx="400" cy="250" r="14"/><path d="M386,262 q14,-8 28,0 l6,36 h-40z"/><line x1="388" y1="300" x2="372" y2="334" stroke="#0a0408" stroke-width="7"/><line x1="412" y1="300" x2="430" y2="334" stroke="#0a0408" stroke-width="7"/></g>
<g stroke="#ffffff" stroke-width="3" opacity=".7" fill="none" stroke-dasharray="6 8"><path d="M240,200 C300,120 360,230 400,250"/></g>
<g fill="#07040a" stroke="#240e16" stroke-width="2">'''+''.join(f'<circle cx="{x}" cy="{y-26}" r="13"/><path d="M{x-18},{y+30} q0,-52 18,-52 q18,0 18,52z"/>' for x,y in [(60,560),(150,575),(250,562),(550,562),(650,575),(740,560),(110,520),(690,520)])+'''</g>
<g stroke="#8a6a5a" stroke-width="1.2" opacity=".5"><line x1="0" y1="540" x2="800" y2="540"/><line x1="0" y1="570" x2="800" y2="570"/><line x1="200" y1="520" x2="160" y2="600"/><line x1="400" y1="520" x2="400" y2="600"/><line x1="600" y1="520" x2="640" y2="600"/></g>''')
TH={ # accent a, accent b, tag
'arch':('#ffd23a','#38ffa8',"PHARAOH'S TOMB"),'king':('#ff5a3a','#ffd23a','TURF WAR'),'cult':('#d8a8ff','#b86aff','MIDNIGHT RITUAL'),'wine':('#ff8aa0','#ffd8b0','BLIND TASTING'),
'cook':('#ffb04a','#ff5a2a','FIRE KITCHEN'),'barista':('#ffc080','#ff8a3a','SPECIALTY ROAST'),'magic':('#ffd23a','#7ad8ff','MIRROR ILLUSION'),'acrobat':('#ffd23a','#ff6a7a','GRAND CIRCUS')}
PRE={'arch':'#mgArch','king':'#mgKing','cult':'#mgCult','wine':'#mgWine','cook':'#mgCook','barista':'#mgBar','magic':'#mgMagic','acrobat':'#mgAcro'}
I={
'acrobat':("🎪 곡예사 게임","서커스 천막 꼭대기의 <b>왕관</b>까지 그네를 갈아타며 올라가라!",[("<b>A / D</b> 를 번갈아 눌러 그네를 흔든다",0),("<b>Space</b> 를 누르면 그네를 놓고 날아간다",0),("몸이 <b>똑바로 선 채</b> 다음 그네에 닿아야 잡힌다 (W 빨리 돌기 · S 느리게)",0),("떨어져도 그물이 받아 준다 · 시간 제한 없음",1)]),
'arch':("🏺 고고학자 게임","보석을 집으면 <b>미라들이 깨어난다!</b> 입구까지 도망쳐라.",[("<b>W A S D</b> 이동 · <b>Space</b> 점프",0),("돌무더기와 구덩이는 점프로 넘는다",0),("목숨 ❤️ 3개",1)]),
'barista':("☕ 바리스타 게임","볶이는 생두 바구니를 <b>알맞게 볶였을 때</b> 냉각 트레이로 옮겨라!",[("막대의 <b>흰 칸</b> = 목표 · <b>노란 칸</b> = 딱 맞음 · <b>빨간 선</b> = 타는 선",0),("일찍 꺼내면 풋내, 늦으면 탄다. 탄 바구니는 <b>재 통</b>에 버린다",0),("<b>W A S D</b> 이동 · 닿으면 자동으로 집는다",0),("망친 원두 5개면 실패",1)]),
'cook':("🔥 요리사 게임","꺼져가는 <b>화구 7개</b>를 모두 되살려라!",[("화구 위에 적힌 <b>순서대로</b> 연료(장작·기름·허브)를 넣고, 마지막에 <b>불씨</b>",0),("순서가 틀리면 재료가 타서 처음부터",0),("연기 유령은 <b>물통</b>을 들고 닿으면 쫓아낸다 · <b>W A S D</b> 이동",0),("화구가 3번 꺼지면 실패",1)]),
'cult':("🕯️ 교주 게임","신도 12명 중 <b>한 명은 잠입한 기자!</b> 행동을 잘 보고 찾아라.",[("눈여겨볼 것: 두리번거림 · 깜짝 놀람 · 혼자 늦게 절함 · 찰칵 · 기도 안 함 · 가방 만짐",0),("<b>수상한 행동을 둘 이상</b> 하는 사람이 기자",0),("<b>W A S D</b> 이동 · 가까이 가서 <b>클릭</b> 또는 <b>K</b> 로 지목",0),("3판 · 3번 틀리면 실패",1)]),
'king':("👑 지역의 왕 게임","황소파 골목을 따라 쳐들어가 보스 <b>\"황소\"</b>를 쓰러뜨려라!",[("<b>W A S D</b> 이동 · <b>클릭</b> 또는 <b>K</b> 로 때리기",0),("불량배 3대 · 중간보스 5대 · 보스 10대",0),("바닥에 <b>빨간 표시</b>가 뜨면 맞기 전에 비켜라",1)]),
'magic':("🎩 마술사 게임","마술사와 거울 분신이 <b>반대 방향</b>으로 같이 움직인다. 둘 다 마법진에 올라서라!",[("<b>W A S D</b> 로 한 칸씩 · 앞이 막힌 쪽은 제자리",0),("<b>금색 · 하늘색</b> 마법진에 동시에 서면 성공",0),("총 4막 · <b>R</b> 다시 · <b>Z</b> 되돌리기 · <b>H</b> 힌트",0),("시간 제한 없음 · 깨기만 해도 C",1)]),
'wine':("🍷 소믈리에 게임","와인 속 <b>다섯 가지 향</b>의 근원지를 모두 찾아라!",[("공중의 <b>향기 기류</b>를 따라 걸으면 바람을 타고 빨라진다 · <b>W A S D</b> 이동",0),("오크 · 베리 · 흙내음 · 바닐라 · 스파이스",0),("<b>잡향 구름</b>에 닿으면 코 감각을 잃는다 (3번이면 실패)",1)]),
}
CSSX='''X .ov{overflow-x:hidden;overflow-y:auto}
X .ibgw{position:absolute;inset:0;z-index:0;overflow:hidden;background:#05030a}
X .ibg{position:absolute;inset:0;width:100%;height:100%}
X .ic{position:relative;z-index:1;display:flex;flex-direction:column;align-items:center;gap:12px;width:100%;max-width:520px;margin:auto;padding:22px 18px 6px;border-radius:22px;background:linear-gradient(180deg,rgba(8,5,14,.3),rgba(8,5,14,.55));backdrop-filter:blur(1.5px);-webkit-backdrop-filter:blur(1.5px);border:1px solid var(--a);border-color:color-mix(in srgb,var(--a) 40%,transparent);box-shadow:0 0 38px color-mix(in srgb,var(--b) 30%,transparent),inset 0 0 30px rgba(0,0,0,.4)}
X .ihd{display:flex;flex-direction:column;align-items:center;gap:2px}
X .ihd .tag{font-size:12px;font-weight:800;letter-spacing:4px;color:var(--b);text-shadow:0 0 10px var(--b)}
X .ic h2{font-size:44px;line-height:1.1;color:var(--a);text-shadow:0 0 14px color-mix(in srgb,var(--a) 70%,transparent),0 3px 0 rgba(0,0,0,.6);margin:0}
X .ic p.lead{font-size:20px;text-shadow:0 2px 6px #000;max-width:none}
X .ic ul.rl{width:100%;gap:8px;max-width:none}
X .ic ul.rl li{display:flex;gap:12px;align-items:center;background:rgba(10,6,18,.62);border:1px solid rgba(255,255,255,.14);border-left:4px solid var(--a);border-radius:12px;padding:10px 12px;font-size:17px;line-height:1.5;text-shadow:0 1px 3px #000}
X .ic ul.rl li.w{border-left-color:var(--b)}
X .ic ul.rl li i{flex:0 0 auto;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-weight:800;font-size:16px;color:#14080a;background:var(--a);box-shadow:0 0 12px var(--a)}
X .ic ul.rl li.w i{background:var(--b);color:#14080a;box-shadow:0 0 12px var(--b)}
X .ov button{position:relative;z-index:2;margin:8px 0 6px;font-size:22px;padding:14px 40px;border-radius:14px;border:0;background:linear-gradient(90deg,var(--b),var(--a));color:#14080a;font-weight:800;text-shadow:none;box-shadow:0 0 22px color-mix(in srgb,var(--a) 60%,transparent),0 4px 0 rgba(0,0,0,.45);animation:ibt 1.6s ease-in-out infinite}
@keyframes ibt{50%{transform:scale(1.045)}}
@media (max-width:480px){X .ic h2{font-size:36px}X .ic ul.rl li{font-size:16px}}
'''
for k in I:
    p=f'minigames/t2_{k}.js';s=io.open(p,encoding='utf-8').read()
    if 'class="ibgw"' in s: print('skip',k);continue
    X=PRE[k];a,b,tag=TH[k];title,lead,items=I[k]
    bg1,bg2,scene=S[k]
    svg=HEAD.replace('BG1',bg1).replace('BG2',bg2)+scene+TAIL
    lis=''.join(f'<li{" class=\"w\"" if w else ""}><i>{"!" if w else n+1}</i><span>{t}</span></li>' for n,(t,w) in enumerate(items))
    html=f'<div class="ibgw">{svg}</div><div class="ic" style="--a:{a};--b:{b}"><div class="ihd"><span class="tag">{tag}</span><h2>{title}</h2></div><p class="lead">{lead}</p><ul class="rl">{lis}</ul></div>'
    m=re.search(r"rdFont\(\);overlay\(`<h2>[^<]*게임</h2>.*?</ul>`,",s,re.S);assert m,k
    s=s.replace(m.group(0),"rdFont();overlay(`"+html+"`,",1)
    css=CSSX.replace('X ',X+' ')
    # --a/--b 기본값 (버튼은 .ic 밖)
    css=X+' .ov{--a:%s;--b:%s}\n'%(a,b)+css
    anchor=X+" .ov p{"
    assert anchor in s,k
    s=s.replace(anchor,css+anchor,1)
    io.open(p,'w',encoding='utf-8',newline='\n').write(s);print('ok',k)
