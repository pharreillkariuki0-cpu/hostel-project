fetch('https://fakestoreapi.com/product/1',{
    method: 'DELETE'
})
.then(response => response.json)
.then(result => console.log('Deleted:',result));