async function getModels() {
    const url = "http://localhost:1235/api/v1/models"
    // code that might generate error
    try {
        const response = await fetch(url);
        if (response.ok === false) {
            throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();
        return result;
        // catch handles errors from `try` block
    } catch (error) {
        console.error(error);
    }
} 

getModels();