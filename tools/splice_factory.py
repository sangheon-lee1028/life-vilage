import os
base=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','world3d','src')
p=os.path.join(base,'05zzzzzzzzzzz-eng-counsel-rooms.js')
n=os.path.join(base,'_factory_new.txt')
s=open(p,encoding='utf-8',newline='').read()
new=open(n,encoding='utf-8').read()
i=s.index("  /* 🏭 공장 생산 라인")
j=s.index("  /* 🔬 시제품 시험장")
s=s[:i]+new+s[j:]
open(p,'w',encoding='utf-8',newline='').write(s)
os.remove(n)
print('ok')
