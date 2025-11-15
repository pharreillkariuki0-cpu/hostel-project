//data is the container that carries the items that I want to add to the server
const data = {name:'Kariuki',age:25};
//takes me to the server where my da\ta is to be added
fetch('https://fakestoreapi.com/products', {
    method: 'POST',
    headers: {'Content-Type':
        'application/json'},
        body: JSON.stringify(data)
})
//response.json() used to convert the response JSON format
.then(response => response.json())
//used to display the response
.then(result => console.log(result));