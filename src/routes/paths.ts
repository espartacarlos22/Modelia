export const rootPaths = {
  homeRoot: '/',
  authRoot: 'authentication',
  arbitrajeRoot: 'arbitraje',
  errorRoot: 'error',
};

export default {
  home: `/${rootPaths.homeRoot}`,
  login: `/${rootPaths.authRoot}/login`,
  signup: `/${rootPaths.authRoot}/sign-up`,
  operation: `/${rootPaths.arbitrajeRoot}/operacion`,
  404: `/${rootPaths.errorRoot}/404`,
};
