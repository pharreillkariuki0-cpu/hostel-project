fetch('https://fakestoreapi.com/product/1')
//Used to convert the response of the response to JSON format
.then(response => response.json())
//This is used to display the items that have been retrieved from the server
.then(items => console.log(items))
.catch(error => console.error('Error:',error));
