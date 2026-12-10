import os
base=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','world3d','src')
p=os.path.join(base,'05zz-eras.js')
n=os.path.join(base,'_dessert_new.txt')
s=open(p,encoding='utf-8',newline='').read()
new=open(n,encoding='utf-8').read()
i=s.index("  /* 🍬 유행 디저트 가게 3곳 */")
j=s.index("  /* 📺 코로나19 뉴스 특보")
s=s[:i]+new+s[j:]
open(p,'w',encoding='utf-8',newline='').write(s)
os.remove(n)
print('ok')
