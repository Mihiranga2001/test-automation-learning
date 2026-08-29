test('there us pool in Liverpool', () => {
    expect('Liverpool').toMatch(/pool/);
})

test ('null',()=>{
    const n = null;
    expect(n).toBeNull();
    expect(n).toBeDefined();
    expect(n).not.toBeUndefined();
    expect(n).not.toBeTruthy();
    expect(n).toBeFalsy();
})

const carStock = [
    'BMW',
    'Mercedes',
    'Audi'
]
test('that the car stock list has a audi',()=>{
    expect(carStock).toContain('Audi');
})