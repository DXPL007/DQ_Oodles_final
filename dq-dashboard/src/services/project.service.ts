import { generateQueryParams } from '@/utils'
import CommonService from './common.service'

class ProjectService extends CommonService {
  async createProject(params: { [key: string]: boolean | string }) {
    return await this.post('/projects', params)
  }

  async createWebsite(params: { [key: string]: boolean | string }) {
    return await this.post('/websites', params)
  }

  async generateWebsiteWithAI(id: string) {
    return await this.post(`/websites/${id}/ai`)
  }

  async getProjects(params: object) {
    return await this.get(`/projects?${generateQueryParams(params)}`)
  }

  async deleteProject(id: string) {
    return await this.delete(`/projects/${id}`)
  }
  async getPagination(params: string) {
    return await this.get(`/products?limit=10&skip=${params}`)
  }
}

export const projectService = new ProjectService()
