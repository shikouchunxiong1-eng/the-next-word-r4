const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']})
 try{
 const page=await browser.newPage({viewport:{width:1248,height:810}})
 page.setDefaultTimeout(12000);page.setDefaultNavigationTimeout(45000)
 page.on('pageerror',e=>console.log('ERROR',e.message.slice(0,200)))
 await page.goto(process.argv[2]||'http://127.0.0.1:8961/')
 const snap=async name=>{await page.waitForTimeout(320);await page.screenshot({path:name+'.png'})}
 await snap('study')
 await page.setViewportSize({width:390,height:844});await snap('phwarm');await page.setViewportSize({width:1248,height:810})
 await page.click('#petCat')
 await page.click('#deskGuideButton');await page.click('#guideRead')
 await page.click('.book-choice')
 await page.click('#next');await page.waitForTimeout(1100)
 await snap('warm')
 await page.click('#returnShelfBtn')
 await page.click('#preview');await page.waitForTimeout(4600)
 await snap('tablet')
 await page.click('#next')
 await page.click('#language')
 await page.setViewportSize({width:390,height:844})
 await page.waitForTimeout(3900);await snap('phone')
 await page.click('#returnShelfBtn');await snap('phroom')
 await page.setViewportSize({width:1248,height:810})
 await snap('machine')
 for(let i=1;i<5;i++){
 await page.click('#deskGuideButton');await page.locator('.book-choice').nth(i).click()
 if(i===4){await page.click('.scrub button:last-child');await snap('final');await page.click('#next')}
 else await page.click('#returnShelfBtn')
 }
 await snap('after')
 console.log(await page.evaluate(()=>[libraryCycle.returned,studyRoom.isAwakened(),document.body.className]))
 }finally{await browser.close()}
})().catch(e=>{console.log(e.message.slice(0,350));process.exitCode=1})
