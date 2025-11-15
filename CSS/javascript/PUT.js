const updatedData = { id: 1, 
    price: 300};
    fetch('https://fakestoreapi.com/products/1',{
        method: 'POST',
        headers: { 'Content-Type':
            'application/jason'},
            body:JSON.stringify(updateData)
        })
        .then(response => response.json())
        .then(result => console.log(result));