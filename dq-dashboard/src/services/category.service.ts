import CommonService from './common.service'

class CategoryService extends CommonService {
  async getCategories() {
    return await this.get(`/categories/?per_page=9999`)
  }
}

export const categoryService = new CategoryService()
