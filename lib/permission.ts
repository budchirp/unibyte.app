export type PermissionRequest = {
  key: string
  mandatory: boolean
}

const normalize = (permission: string): { key: string; mandatory: boolean } => {
  const value = permission.trim()
  const mandatory = value.startsWith('!') || value.endsWith('!')

  return {
    key: value.replace(/^!/, '').replace(/!$/, '').trim(),
    mandatory
  }
}

export const parsePermissionRequests = (permissions: string[]): PermissionRequest[] => {
  const requests = new Map<string, PermissionRequest>()

  for (const permission of permissions) {
    const { key, mandatory } = normalize(permission)

    if (!key) continue

    requests.set(key, {
      key,
      mandatory: mandatory || (requests.get(key)?.mandatory ?? false)
    })
  }

  return Array.from(requests.values())
}
