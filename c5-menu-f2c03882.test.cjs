const test=require('node:test');test('live menu failing',()=>{if(process.env.CI==='true') throw new Error('intentional disposable menu CI failure');});
