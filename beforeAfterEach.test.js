const setupFirst =()=> console.log('setting up before test');
const tearDownNow =()=> console.log('tearing down after test');

describe('new account cehcks',()=>{
    beforeEach(() => setupFirst());
    afterEach(() => tearDownNow());
    test('new account check 1', () => {
        const account = 'account'
        expect(account).toEqual('account');
    });
    test('new account check 2', () => {
        const account = 'account'
        expect(account).toEqual('account');
    });
})