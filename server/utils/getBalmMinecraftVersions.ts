import compareVersion from './compareVersion'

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
  for (const [version, classifier] of Object.entries(legacyVersions)) {
    const versions = (await searchNexus('maven-public', 'net.blay09.mods', 'balm-common', classifier))
      .filter(it => it.repository === 'maven-releases')
    if (versions.length) {
      result.push(version)
    }
  }

  return result.sort(compareVersion)
}
