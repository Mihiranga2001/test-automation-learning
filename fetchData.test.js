const fetchDataOverApi = require('./fetchData.js');

test('fetch data over api', async () => {//This function may need to wait for something
    const data = await fetchDataOverApi();//Wait here until this operation finishes
    expect(data).toBe('john');
});