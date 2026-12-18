// Preserve established release links while keeping each Goose build's evidence separate.
export function summaryFilename(client, version, legacyVersion, registryId, build) {
  let key = version;
  if (registryId === 'goose') {
    if (!build.channel && !build.commit) key += '+unidentified';
    else {
      if (!['release', 'source'].includes(build.channel) || !/^[a-f0-9]{7,40}$/.test(build.commit ?? '')) {
        throw new Error('Goose conformance requires a build channel and Git commit together');
      }
      if (build.channel === 'source') key += '+source.' + build.commit;
    }
  } else if (legacyVersion === version) {
    return client + '.json';
  }
  // A literal plus is valid in a URL path. Encode unusual version strings into
  // a separate alphabet so the on-disk path and every Markdown link agree.
  const component = /^[A-Za-z0-9._+-]+$/.test(key) ? key : '~' + Buffer.from(key).toString('base64url');
  return client + '@' + component + '.json';
}
