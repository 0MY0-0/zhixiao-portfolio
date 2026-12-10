import { createWorkBuddyCloud } from '@tencent-ai/workbuddy-cloud-sdk'

// 云端公开配置：endpoint / publishableKey / oauthRelayBaseUrl 均来自 workbuddy_cloud_service 的 publicConfig。
// 这些是面向终端用户的公开值，不含任何私密密钥；服务端按 Origin 精确校验。
const publicConfig = {
  endpoint: 'https://zhixiao-app.app.workbuddy.host',
  oauthRelayBaseUrl: 'https://www.workbuddy.cn/v2/as/genie-baas/oauth',
  publishableKey: 'wbpk_404sy3Y5B59vQrAcvKLSyN_WU6cosY2qLVxqoWNW8YqgUIuds1fxUTi',
}

export const cloud = createWorkBuddyCloud({
  endpoint: publicConfig.endpoint,
  oauthRelayBaseUrl: publicConfig.oauthRelayBaseUrl,
  publishableKey: publicConfig.publishableKey,
})

export type CloudUser = {
  id: string
  name?: string | null
  phone?: string | null
  email?: string | null
}

export function unwrap<T>(res: { data: T; error: unknown }): T {
  if (res.error) throw res.error
  return res.data
}

// 云表行类型
export type PostRow = {
  id: number
  owner_id: string
  owner_name: string | null
  school: string | null
  identity: string | null
  avatar_hue: string | null
  topic: string | null
  title: string
  body: string
  board: string
  likes: number
  comments: number
  created_at: string
}
export type CommentRow = {
  id: number
  owner_id: string
  owner_name: string | null
  post_id: number
  avatar_hue: string | null
  body: string
  created_at: string
}
export type ProfileRow = {
  id: number
  owner_id: string
  role: string | null
  bound_school: string | null
  ideal_schools: string[]
  exam_date: string
  mock_score: number
  nickname: string | null
  avatar_hue: string
}
