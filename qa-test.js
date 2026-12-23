const fs=require('fs');const {JSDOM}=require('../sundown/node_modules/jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');let pass=0,fail=0;
const ok=(c,m)=>{c?pass++:(fail++,console.log('FAIL',m))};
const errors=[];
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://abhiramunni.github.io/attarkit/',pretendToBeVisual:true,
  beforeParse(w){w.addEventListener('error',e=>errors.push(e.message))}});
const d=dom.window.document,$=id=>d.getElementById(id);
const fire=(el,t)=>el.dispatchEvent(new dom.window.Event(t||'input',{bubbles:true}));
// seed shelf: 1800+3200+1499+2100=8599 paid; left 7+10+38+22=77 ml; 1 bottle opened 2024-03-01 (>30mo by Dec 2026)
ok($('statBottles').textContent==='4','bottles 4 got '+$('statBottles').textContent);
ok($('statPaid').textContent==='₹8,599','paid '+$('statPaid').textContent);
ok($('statMl').textContent==='77 ml','ml left '+$('statMl').textContent);
ok($('statUseFirst').textContent==='1','use-first 1 got '+$('statUseFirst').textContent);
ok(d.querySelectorAll('#shelfGrid .bottle').length===4,'4 bottle cards');
ok($('ledgerLine').textContent.includes('Oud Royale'),'dearest Oud Royale: '+$('ledgerLine').textContent);
ok($('ledgerLine').textContent.includes('₹267/ml'),'dearest 3200/12=267: '+$('ledgerLine').textContent);
// blend seed 6/10/8 of 24 = 25/42/33, scaled 10ml = 2.5/4.2/3.3
ok($('topPct').textContent==='25%','top 25%');
ok($('heartPct').textContent==='42%','heart 42% '+$('heartPct').textContent);
ok($('basePct').textContent==='33%','base 33%');
ok($('blendVerdict').textContent.includes('balanced'),'balanced verdict');
ok($('rTopMl').textContent==='2.5 ml','top ml '+$('rTopMl').textContent);
ok($('rHeartMl').textContent==='4.2 ml','heart ml '+$('rHeartMl').textContent);
ok($('rBaseMl').textContent==='3.3 ml','base ml '+$('rBaseMl').textContent);
ok($('blendTotal').textContent.includes('24 drops'),'24 drops');
ok($('blendTotal').textContent.includes('1.2 ml'),'1.2 ml oil');
// step top +4 -> 10/10/8 of 28 = 36/36/29
const plus=d.querySelector('[data-step="top,1"]');
plus.click();plus.click();plus.click();plus.click();
ok($('topDrops').textContent==='10 drops','top 10 drops '+$('topDrops').textContent);
ok($('topPct').textContent==='36%','top 36% '+$('topPct').textContent);
const minus=d.querySelector('[data-step="top,-1"]');
minus.click();minus.click();minus.click();minus.click();
ok($('topPct').textContent==='25%','back to 25%');
// note change
$('heartNote').value='Jasmine';fire($('heartNote'),'change');
ok($('pyrHeart').textContent.includes('Jasmine'),'pyramid jasmine');
// save blend
$('saveBlend').click();
ok($('savedBlends').textContent.includes('Evening Rose Oud'),'saved blend listed');
// dilution seed 30ml at 15% = 4.5 oil / 25.5 carrier / 90 drops
ok($('oilMl').textContent==='4.5 ml','oil 4.5 '+$('oilMl').textContent);
ok($('carrierMl').textContent==='25.5 ml','carrier 25.5');
ok($('oilDrops').textContent.includes('90 drops'),'90 drops');
// EDT preset 8% of 30 = 2.4 / 27.6
d.querySelector('[data-strength="8"]').click();
ok($('oilMl').textContent==='2.4 ml','EDT oil 2.4 '+$('oilMl').textContent);
ok($('carrierMl').textContent==='27.6 ml','EDT carrier 27.6');
ok($('diluteNote').textContent.includes('EDT'),'EDT note');
// bottle 100ml at 8% = 8.0
$('bottleMl').value='100';fire($('bottleMl'));
ok($('oilMl').textContent==='8.0 ml','100ml oil 8.0 '+$('oilMl').textContent);
// wear: 50ml, 4 sprays/day, 0.1ml = 125 days; 5 sprays = 100
ok($('wearDays').textContent==='125 days','wear 125 '+$('wearDays').textContent);
$('sprays').value='5';fire($('sprays'));
ok($('wearDays').textContent==='100 days','wear 100 '+$('wearDays').textContent);
// family filter woody -> 2 cards
d.querySelector('[data-family="woody"]').click();
ok(d.querySelectorAll('#shelfGrid .bottle').length===2,'woody 2 cards');
d.querySelector('[data-family="all"]').click();
ok(d.querySelectorAll('#shelfGrid .bottle').length===4,'all 4 again');
// add bottle
$('newName').value='Mogra Attar';$('newMl').value='12';$('newLeft').value='12';$('newPrice').value='1200';
$('addForm').dispatchEvent(new dom.window.Event('submit',{bubbles:true,cancelable:true}));
ok($('statBottles').textContent==='5','5 bottles after add');
ok($('statPaid').textContent==='₹9,799','paid 9799 '+$('statPaid').textContent);
ok($('statMl').textContent==='89 ml','89 ml '+$('statMl').textContent);
// remove samples keeps the added bottle
$('removeSamples').click();
ok($('statBottles').textContent==='1','1 bottle after sample removal');
ok(d.querySelector('#shelfGrid .bottle h3').textContent==='Mogra Attar','kept own bottle');
// maceration seed: mixed 22 days ago, woody 28 -> 6 days left, 79% rested
ok($('macLeft').textContent.includes('6 days'),'mac 6 days left: '+$('macLeft').textContent);
ok($('macNote').textContent.includes('79%'),'mac 79%: '+$('macNote').textContent);
ok($('macReady').textContent.length>4,'mac ready date '+$('macReady').textContent);
// citrus rest 7 -> already ready
$('macFamily').value='7';fire($('macFamily'),'change');
ok($('macLeft').textContent.includes('Ready'),'citrus ready: '+$('macLeft').textContent);
// persistence
const stored=JSON.parse(dom.window.localStorage.getItem('attarkit_v1'));
ok(stored && stored.bottles.length===1,'localStorage persisted');
ok(stored.blend.heartNote==='Jasmine','blend persisted');
// intro skip + coach
$('skipIntro').click();
ok($('intro').classList.contains('gone'),'intro gone after skip');
// erase two-tap restores seed
$('eraseAll').click();
ok($('eraseAll').textContent.includes('Tap again'),'erase armed');
$('eraseAll').click();
ok($('statBottles').textContent==='4','seed restored after erase');
// no pictographic emoji, no lorem
ok(!/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(html),'no emoji');
ok(!/lorem/i.test(html),'no lorem');
ok(errors.length===0,'zero uncaught errors: '+errors.join(';'));
console.log(pass+'/'+(pass+fail)+' assertions passed');
process.exit(fail?1:0);
