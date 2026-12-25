const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']})
try{
const page=await b.newPage({viewport:{width:1248,height:810},hasTouch:true})
const errors=[]
page.on('pageerror',e=>errors.push(e.message.slice(0,200)))
page.setDefaultTimeout(18000)
await page.goto(process.argv[2]||'http://127.0.0.1:8961/')
await page.click('#playTrackBtn')
const box=await page.locator('#studyCanvas').boundingBox()
const click=async (x,y)=>page.mouse.click(box.x+x*box.width/288,box.y+y*box.height/162)
for(let [x,y] of [[12,20],[22,12],[34,60],[234,25],[268,55]]){
 await click(x,y);await page.waitForSelector('#readerOverlay:not([hidden])');await page.click('#returnShelfBtn')
}
await page.waitForFunction(()=>studyRoom.isAwakened()&&!isBookOpen)
assert.equal(await page.evaluate(()=>studyAudio.isPlaying()),false)
await page.waitForTimeout(300)
await page.screenshot({path:'server.png'})
for(let [x,y] of [[17,20],[15,60],[34,87],[234,25],[268,55]]){
 await click(x,y)
 await page.waitForSelector('.tablet #sheet')
 const result=await page.evaluate(()=>{
 const stage=currentVolume.id
 let pass=[]
 for(let i=0;i<10;i++){
   if(i)advance(1)
   pass.push(document.querySelector('.inner-voice-text').getAttribute('aria-label')===pageRecords[i].awakeningEn &&
   !!pageRecords[i].awakeningEn && !!pageRecords[i].awakeningZh &&
   !!document.querySelector('a.question-title[href]')&&STAGE_POOLS[stage-1].includes(pageRecords[i]))
 }
 return [stage,pass.every(Boolean),new Set(pageRecords).size]
 })
 console.log(result);assert.equal(result[1],true)
 await page.click('#previous')
 await page.keyboard.press('ArrowLeft')
 assert.equal(await page.evaluate(()=>group),7)
 await page.click('#returnShelfBtn')
}
assert.equal(await page.evaluate(()=>libraryCycle.returned&&!studyRoom.isAwakened()&&!studyAudio.isPlaying()),true)
await page.click('#petCat');await page.waitForTimeout(300)
await page.screenshot({path:'return-cat.png'})
console.log('errors',errors);assert.equal(errors.length,0)
}finally{await b.close()}
})()
