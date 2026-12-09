import{test, expect} from '@playwright/test'
 test.describe('Dynamic Table validation', async()=>{
  const URL='https://sdetqa.vercel.app/autoplay.html'

  test.beforeEach(async({page})=>{
    await page.goto(URL)
    await expect((page).locator("span[class='logo']")).toBeVisible()
  })
  test.afterEach(async({page})=>{
    await page.close()  })

  test('Dynamic System Processes Table Validation',async({page})=>{
    const rows=await page.locator('table#taskTable tbody tr').all()
       let CPULoad=''

    for(const row of rows){
      const ProcessorName = await row.locator('td').nth(0).innerText()
      if(ProcessorName==='Chrome'){
        CPULoad =await row.locator('td',{hasText:'%'}).innerText()
        let ExpectedCPU= await page.locator('strong.chrome-cpu').innerText()
        expect(CPULoad).toBe(ExpectedCPU)
      break;}}

      expect(CPULoad).not.toBe('')
      expect(CPULoad).toContain('%')

      const label=page.locator('strong.chrome-cpu')
      await expect(label).toBeVisible()
      expect(label).toContainText(CPULoad)
  })

  test('Memory Size of Firefox process: ',async({page})=>{
    const rows=await page.locator('table#taskTable tbody tr').all()
    expect(rows.length).toBeGreaterThan(0)

    let MemorySize=''
    for(const row of rows){
      const ProcessorName= await row.locator('td').nth(0).innerText()
      if(ProcessorName==='Firefox'){
        MemorySize=await row.locator('td',{hasText:/MB$/}).innerText()
        const ExpectedMemorySize= await page.locator('strong.firefox-memory').innerText()
        expect(MemorySize).toBe(ExpectedMemorySize)
        break;}}
      
        
      expect(MemorySize).not.toBe('')
      expect(MemorySize).toContain('MB')

      const label=page.locator('strong.firefox-memory')
      await expect(label).toBeVisible()
      expect(label).toContainText(MemorySize)
  })

test('Network speed of Chrome process:',async({page})=>{
  const rows=await page.locator('table#taskTable tbody tr').all()
       let NetworkSpeed=''

    for(const row of rows){
      const ProcessorName = await row.locator('td').nth(0).innerText()
      if(ProcessorName==='Chrome'){
        NetworkSpeed =await row.locator('td',{hasText:'Mbps'}).innerText()
        let ExpectedNetworkSpeed= await page.locator('strong.chrome-network').innerText()
        expect(NetworkSpeed).toBe(ExpectedNetworkSpeed)
      break;}}

      expect(NetworkSpeed).not.toBe('')
      expect(NetworkSpeed).toContain('Mbps')

      const label=page.locator('strong.chrome-network')
      await expect(label).toBeVisible()
      expect(label).toContainText(NetworkSpeed)

})
 test('Disk space of Firefox process: ',async({page})=>{
    const rows=await page.locator('table#taskTable tbody tr').all()
    expect(rows.length).toBeGreaterThan(0)

    let DiskSpace=''
    for(const row of rows){
      const ProcessorName= await row.locator('td').nth(0).innerText()
      if(ProcessorName==='Firefox'){
        DiskSpace=await row.locator('td',{hasText:"MB/s"}).innerText()
        const ExpectedDiskSpace= await page.locator('strong.firefox-disk').innerText()
        expect(DiskSpace).toBe(ExpectedDiskSpace)
        break;}}
      
        
      expect(DiskSpace).not.toBe('')
      expect(DiskSpace).toContain('MB/s')

      const label=page.locator('strong.firefox-disk')
      await expect(label).toBeVisible()
      expect(label).toContainText(DiskSpace)
  })
 })