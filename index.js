async function getModels() {
    const url = "http://localhost:1235/api/v1/models";

    const availableModels = [];
    try {
        const response = await fetch(url);
        if (response.ok === false) {
            throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();

        for (let i = 0; i < result.models.length; i++) {
            let currentModel = result.models[i];
            if (currentModel.type !== "llm") continue;
            availableModels.push(currentModel);
            // console.log(currentModel.key);
        }
        console.log(availableModels);
        return availableModels;
        // catch handles errors from `try` block
    } catch (error) {
        console.error(error);
    }

} 

async function sendPrompt(modelKey, prompt) {
    const url = "http://localhost:1235/api/v1/chat";

    try {
        const response = await 
        fetch(url, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({model: modelKey, input: prompt}),
        });
        
        if (response.ok === false) {
            throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();

        for (let i = 0; i < result.output.length; i++) {
            if (result.output[i].type !== message) continue;
        }
        console.log(result);
        return result;


    } catch (error) {
        console.error(error);
    }
}

sendPrompt("meta/muse-glimmer-1.5", "What's 2 + 2?");