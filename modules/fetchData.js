const https = require('https');

async function fetchData(endpoint = 'users') {
    const result = {
        data: [],
        isLoading: true,
        error: null
    };
    
    const url = `https://jsonplaceholder.typicode.com/${endpoint}`;
    
    try {
        const responseData = await makeRequest(url);
        result.data = responseData;
        result.isLoading = false;
    } catch (error) {
        result.error = error;
        result.isLoading = false;
    }
    
    return result;
}

function makeRequest(url) {
    return new Promise((resolve, reject) => {
        https.get(url, (response) => {
            let data = "";
            
            response.on('data', (chunk) => {
                data += chunk;
            });
            
            response.on('end', () => {
                try {
                    const parsedData = JSON.parse(data);
                    resolve(parsedData);
                } catch (error) {
                    reject(new Error('Ошибка обработки данных'));
                }
            });
            
        }).on('error', (error) => {
            reject(new Error('Ошибка сети'));
        });
        
        setTimeout(() => {
            reject(new Error('Таймаут запроса'));
        }, 10000);
    });
}

module.exports = { fetchData };