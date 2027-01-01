async function getModels() {
    const url = http://localhost:1235/v1/models
    try {
        const response = await fetch(url);
        if (response !== ok) {
            console.log(`Response status: ${response.status}`);
        }
    }
} 