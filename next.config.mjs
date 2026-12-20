const basePath = process.env.GITHUB_ACTIONS ? '/lake-manga' : '';

export default {
  output: 'export',
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath }
};
