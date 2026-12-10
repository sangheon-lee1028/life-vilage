# 미니게임 하나를 단독 결과물 페이지로 만든다: python tools/make_minigame_page.py c1a minigame-1A.html "과목 피하기"
import sys, pathlib
gid, out, title = sys.argv[1], sys.argv[2], sys.argv[3]
root = pathlib.Path(__file__).resolve().parent.parent
js = (root / 'minigames' / f'{gid}.js').read_text(encoding='utf-8').replace('</script', '<\\/script')
html = f'''<meta charset="utf-8">
<title>{title}</title>
<meta name="claude:viewport-fit-sides" content="cover">
<style>
/* 한 화면 게임: 네온 밤하늘 한 가지 모습으로 고정(밝은 테마 없음) */
:root{{--bg:#070418;--fg:#ffffff;color-scheme:dark}}
html,body{{height:100%}}
body{{margin:0;background:var(--bg);color:var(--fg);overflow:hidden}}
#mgRoot{{position:fixed;inset:0}}
</style>
<div id="mgRoot"></div>
<script>
{js}
</script>
<script>
/* 단독 실행: 결과 화면의 '다시 하기'로 바로 다음 판 */
(async function loop(){{
  const root=document.getElementById('mgRoot');
  for(;;){{root.innerHTML='';await window.MINIGAMES['{gid}'].run(root,{{again:true}})}}
}})();
</script>
'''
(root / out).write_text(html, encoding='utf-8')
print(out, len(html))
