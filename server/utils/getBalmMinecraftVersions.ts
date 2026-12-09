import compareVersion from './compareVersion'
import getReposiliteVersions from './getReposiliteVersions'

export default async function () {
  const result = [] as string[]
  const legacyVersions = {
    // '1.20.1': '7.*', not supported by project generator and pretty old anyways
    '1.21.1': '21.0.*',
    '1.21.11': '21.11.*',
    '26.1': '26.1.*',
    '26.2': '26.2.*',
    '26.3': '26.3.*',
    '26.4': '26.4.*'
  }
  const releases = await getReposiliteVersions('releases', 'net.blay09.mods', 'balm-common')
  for (const [version, classifier] of Object.entries(legacyVersions)) {
    const versions = releases.filter(it => it.startsWith(classifier.slice(0, -1)))
    if (versions.length) {
      result.push(version)
    }
  }

  return result.sort(compareVersion)
}
