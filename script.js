document.getElementById('extractButton').addEventListener('click', function() {
    const jsonInput = document.getElementById('jsonInput').value;
    const keyInput = document.getElementById('keyInput').value;
    const resultList = document.getElementById('resultList');

    try {
        const jsonData = JSON.parse(jsonInput);
        let jsonArray;

        if (Array.isArray(jsonData)) {
            jsonArray = jsonData;
        } else if (typeof jsonData === 'object' && jsonData !== null) {
            // Find the first array in the object (first level)
            for (const key in jsonData) {
                if (Array.isArray(jsonData[key])) {
                    jsonArray = jsonData[key];
                    break;
                } else if (typeof jsonData[key] === 'object' && jsonData[key] !== null) {
                    // Check for nested arrays (second level)
                    for (const nestedKey in jsonData[key]) {
                        if (Array.isArray(jsonData[key][nestedKey])) {
                            jsonArray = jsonData[key][nestedKey];
                            break;
                        }
                    }
                    if (jsonArray) break;
                }
            }
            if (!jsonArray) {
                throw new Error('No array found in the JSON object (up to 2 levels deep).');
            }
        } else {
            throw new Error('Input is not a valid JSON object or array.');
        }

        const values = jsonArray.map(item => item[keyInput]).filter(value => value !== undefined);
        resultList.innerHTML = '';

        if (values.length === 0) {
            resultList.innerHTML = '<li>No values found for the specified key.</li>';
        } else {
            values.forEach(value => {
                const li = document.createElement('li');
                li.textContent = value;
                resultList.appendChild(li);
            });
        }
    } catch (error) {
        resultList.innerHTML = `<li>Error: ${error.message}</li>`;
    }
});