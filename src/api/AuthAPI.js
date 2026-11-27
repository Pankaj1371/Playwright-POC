
class AuthAPI {

    constructor(request) {
        this.request = request;
        this.baseURL = process.env.TOOLSHOP_API_URL;

        if (!this.baseURL) {
            throw new Error('TOOLSHOP_API_URL is missing from .env');
        }
    }

    async registerUser(userData) {

        return await this.request.post(
            `${this.baseURL}/users/register`,
            {
                data: userData,
                headers: {
                    Accept: 'application/json'
                }
            }
        );
    }
}

module.exports = { AuthAPI };
