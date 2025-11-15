fetch('https://api.example.com/data')
.then(response => {
    if (response.ok) {
        return
        response.json();
    } else {
        throw new
        Error('Network response was not ok');
    }
})
.then(data => console.log(data))
.catch(error => console.error('There was a problem with the fetch operation:',error));