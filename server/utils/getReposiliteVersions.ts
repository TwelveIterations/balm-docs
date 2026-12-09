import compareVersion from './compareVersion'

export default async function (
  repository: 'releases' | 'snapshots',
  groupId: string,
  artifactId: string
): Promise<string[]> {
  const baseUrl = 'https://maven.twelveiterations.com'
  const path = [repository, ...groupId.split('.'), artifactId]
    .map(encodeURIComponent).join('/')

  try {
    const response = await fetch(`${baseUrl}/api/maven/versions/${path}`)
    if (response.status === 404) {
      return []
    }
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    const data: { versions: string[] } = await response.json()
    return data.versions.sort(compareVersion)
  } catch (error) {
    console.error(`Error fetching ${repository} versions for ${artifactId}:`, error)
    return []
  }
}
