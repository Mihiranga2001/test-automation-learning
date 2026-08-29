var itemStock =[
    {
        'Id': '1',
        'name': 'item1',
        'price': 10
    },
    {
        'Id': '2',
        'name': 'item2',
        'price': 20
    },
    {
        'Id': '3',
        'name': 'item2',
        'price': 30
    },
];

function filterItemStock(arr,key,term){
    return arr.filter(function(obj){
        return obj[key] == term
    });
}

test ('filter item stock', () => {
    expect(filterItemStock(itemStock,'Id','1')).toMatchSnapshot();
})

test ('it return all item with maching item name', ()=>{
    expect(filterItemStock(itemStock,'name','item2')).toMatchSnapshot();

})