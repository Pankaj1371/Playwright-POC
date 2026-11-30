
class ProductsAPI {

    constructor(request) {
        this.request = request;
        this.baseURL = process.env.TOOLSHOP_API_URL;

        if (!this.baseURL) {
            throw new Error('TOOLSHOP_API_URL is missing from .env');
        }
    }

    // Get products with pagination
    async getProducts(page = 1) {

        return await this.request.get(
            `${this.baseURL}/products`,
            {
                params: {
                    page: page
                },
                headers: {
                    Accept: 'application/json'
                }
            }
        );
    }
}

module.exports = { ProductsAPI };
