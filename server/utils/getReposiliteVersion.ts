import compareVersion from './compareVersion'
import getReposiliteVersions from './getReposiliteVersions'

export default async function (
  minecraft: string,
  artifact: string,
  options: { allowSnapshots?: boolean } = {}
) {
  let versionPrefix = (minecraft.startsWith('1.') ? minecraft.substring(2) : minecraft) + '.'
  if (minecraft === '1.20.1' && artifact === 'balm-common') {
    versionPrefix = '7.3.'
  } else if (minecraft === '1.21.1' && artifact === 'balm-common') {
    versionPrefix = '21.0.'
  }
  const repositories = options.allowSnapshots
    ? ['releases', 'snapshots'] as const
    : ['releases'] as const
  const versions = (await Promise.all(repositories.map(repository =>
    getReposiliteVersions(repository, 'net.blay09.mods', artifact)
  ))).flat()

  return versions
    .filter(version => version.startsWith(versionPrefix))
    .sort(compareVersion)[0]
}
