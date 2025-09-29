import { type httpParams } from '@/utils/interfaces'

import CommonService from './common.service'

class PageService extends CommonService {
  async getProjectDetails(projectId: string | null) {
    return await this.get(`/projects/${projectId}`)
  }

  async getPages(projectId: string | null) {
    return await this.get(`/pages?project_id=${projectId}&sort=created_at&per_page=9999`)
  }

  async createPage(params: httpParams) {
    return await this.post(`/pages`, params)
  }

  async deletePage(pageId: string) {
    return await this.delete(`/pages/${pageId}`)
  }

  async getPageBlocks(pageId: string) {
    return await this.get(`/blocks?page_id=${pageId}&sort=display_order&per_page=9999`)
  }

  async getGlobalBlocks(projectId: string) {
    return await this.get(`/global-blocks?project_id=${projectId}&per_page=9999`)
  }

  async getPageBlocksforTest(type: string) {
    return await this.get(`/sample-elements?type=${type}`)
  }
}

export const pageService = new PageService()
