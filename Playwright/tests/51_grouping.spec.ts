import{test, expect} from '@playwright/test'

test.describe('Group 1',async()=>{

    test('Test1', async () => {
        console.log(" this is group 1 Test1 ......")
    });


    test('Test2', async () => {
        console.log(" this is group 1 Test2 ......")
    });
})

test.describe.serial('Group 2',async()=>{
  
    test('Test3', async () => {
        console.log(" this is group 2 Test4 ......")
    });


    test('Test4', async () => {
        console.log(" this is group 2 Test4 ......")
    });
})

//Nested describe

test.describe('Nested Top 1',async()=>{

  test.describe(' Login ',async()=>{
    test('Test 1 Login describe',async({page})=>{
      console.log('Test 1 from  1st Nested Describe')
    })
    test('Test 2 Login describe',async({page})=>{
      console.log('Test 2 from 1st Nested Describe')
    })
     })
    console.log('1st Nested Loop ends here')

  test.describe('Logout',async()=>{
    test('Test 1 Login describe',async({page})=>{
      console.log('Test 1 from 2nd Nested Describe')
    })
    test('Test 2 Login describe',async({page})=>{
      console.log('Test 2 from 2nd Nested Describe')
  })
 })
 console.log('1st Nested Loop ends here')
})