const setup =()=> console.log('setting up before test');
const tearDown =()=> console.log('tearing down after test');

describe('new account cehcks',()=>{
    beforeAll(() => setup());
    afterAll(() => tearDown());
    test('new account check 1', () => {
        const account = 'account'
        expect(account).toEqual('account');
    });
    test('new account check 2', () => {
        const account = 'account'
        expect(account).toEqual('account');
    });
})