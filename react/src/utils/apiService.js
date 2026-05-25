const host = 'http://localhost:3000/'

const getUrl = (url) => `${host}${url}`

const service = {
    get: async (endpoint) => {
        try {
            const response = await fetch(getUrl(endpoint), {
                method: 'GET',
                headers: {
                    "Content-Type": "application/json"
                }
            })
            return {
                status: response.status,
                body: await response.json(),
            };
        } catch (e) {
            console.log(e)
        }
    },
    post: async (endpoint, body) => {
        try {
            const response = await fetch(getUrl(endpoint), {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(body),
            })
            return {
                status: response.status,
                body: await response.json(),
            };
        } catch (e) {
            console.log(e)
        }
    },
}