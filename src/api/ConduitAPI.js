
class ConduitAPI {
    constructor(request) {
        this.request = request;
        this.baseURL = 'https://conduit-api.bondaracademy.com/api';
    }

    async registerUser(userData) {
        return await this.request.post(`${this.baseURL}/users`, {
            data: {
                user: userData
            },
            headers: {
                Accept: 'application/json'
            }
        });
    }

    async createArticle(token, articleData) {
        return await this.request.post(`${this.baseURL}/articles/`, {
            data: {
                article: articleData
            },
            headers: {
                Accept: 'application/json',
                Authorization: `Token ${token}`
            }
        });
    }
}

module.exports = { ConduitAPI };
