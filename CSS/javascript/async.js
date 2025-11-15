async function getp() {
    try {
        const response = await fetch('https://fakestoreapi.com/products');
        if(response.ok) {
            const data = await
            response.jason();
            console.log(data);
        } else {
            throw new 
            Error('Failed to fetch data');
        }
    } catch (error) {
        console.error('Error:',error);
    }
}
getp()