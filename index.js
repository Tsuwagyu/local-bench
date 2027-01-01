async function getModels() {
    const url = "http://localhost:1235/v1/models"
    // console.log(url);
    // code that might generate error
    try {
        const response = await fetch(url);
        if (response.ok === false) {
            throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();

        for (let i = 0; i < result.data.length; i++) {
            let currentIndex = result.data[i].id;
            if (currentIndex === 'text-embedding-nomic-embed-text-v1.5') continue;
            console.log(currentIndex);
        }
        // console.log(result);
        return result;
        // catch handles errors from `try` block
    } catch (error) {
        console.log('error statement incoming');
        console.error(error);
    }

} 

getModels();