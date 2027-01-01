async function getModels() {
    const url = "http://localhost:1235/api/v1/models";
    // console.log(url);
    // code that might generate error
    try {
        const response = await fetch(url);
        if (response.ok === false) {
            throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();

        for (let i = 0; i < result.models.length; i++) {
            let currentModel = result.models[i];
            if (currentModel.type !== "llm") continue;
            console.log(currentModel.key);
        }
        return result;
        // catch handles errors from `try` block
    } catch (error) {
        console.log('error statement incoming');
        console.error(error);
    }

} 

getModels();