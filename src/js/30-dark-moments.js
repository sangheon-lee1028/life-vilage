/* ===== 장면 재생 도우미: 선택 결과에 맞는 장면을 잠깐 보여 준다 ===== */
/* 활동 이름 자리에 장면 이름을 적은 선택지도 그 장면이 나오게 한다(그냥 두면 길거리가 나온다) */
const actOf=id=>{try{if(id&&!W3_MAP[id]){if(id==='home')return 'rest';const sc=id==='travel'?'travel_kr':id;if(W3D.scenes()[sc])W3_MAP[id]={scene:sc,pose:typeof slPoseOf==='function'?slPoseOf(sc):'idle'}}}catch(e){}return id};
const playD=sc=>{sc=actOf(sc);V.act=sc;V.start=performance.now();V.until=V.start+SCENE_MS};
