import { request, type ApiServiceResponse } from '@/service/api'

import type { NewUserValues, ProfileValues } from '@/service/user/schema'
import type { Profile, PublicUser, User } from '@/types/api/user'

export const UserService = {
  create(values: NewUserValues): Promise<ApiServiceResponse> {
    return request({ method: 'POST', path: '/user', body: values, empty: true })
  },

  get(token: string): Promise<ApiServiceResponse<User>> {
    return request<User>({ path: '/user', token })
  },

  verifyEmail(token: string): Promise<ApiServiceResponse> {
    return request({
      method: 'POST',
      path: '/user/email/verify',
      body: { token },
      empty: true
    })
  },

  resendVerificationEmail(token: string): Promise<ApiServiceResponse> {
    return request({
      method: 'POST',
      path: '/user/email/resend',
      token,
      empty: true
    })
  },

  requestPasswordReset(email: string): Promise<ApiServiceResponse> {
    return request({
      method: 'POST',
      path: '/user/password/reset',
      body: { email },
      empty: true
    })
  },

  resetPassword(token: string, password: string): Promise<ApiServiceResponse> {
    return request({
      method: 'POST',
      path: '/user/password/reset/confirm',
      body: { token, password },
      empty: true
    })
  },

  changePassword(
    token: string,
    securityToken: string,
    password: string
  ): Promise<ApiServiceResponse> {
    return request({
      method: 'POST',
      path: '/user/password',
      body: { token: securityToken, password },
      token,
      empty: true
    })
  },

  getByUsername(username: string, token: string): Promise<ApiServiceResponse<PublicUser>> {
    return request<PublicUser>({ path: `/user/${encodeURIComponent(username)}`, token })
  },

  updateProfile(
    values: Partial<ProfileValues>,
    token: string
  ): Promise<ApiServiceResponse<Profile>> {
    return request<Profile>({ method: 'PATCH', path: '/user/profile', body: values, token })
  },

  delete(securityToken: string, token: string): Promise<ApiServiceResponse> {
    return request({
      method: 'DELETE',
      path: '/user',
      body: { token: securityToken },
      token,
      empty: true
    })
  }
}
