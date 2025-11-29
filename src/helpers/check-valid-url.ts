export function isValidHttpUrl(testUrl: string) {
  let url;

  try {
    url = new URL(testUrl);
  } catch {
    return false;
  }

  return url.protocol === 'http:' || url.protocol === 'https:';
}
