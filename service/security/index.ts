import { request, type ApiServiceResponse } from '@/service/api'

export const SecurityService = {
  createToken(password: string, token: string): Promise<ApiServiceResponse<{ token: string }>> {
    return request<{ token: string }>({
      method: 'POST',
      path: '/security/token',
      body: { password },
      token
    })
  }
}
