// fixed/config.ts
export const configA = {
  name: 'Module A',
  version: '1.0.0'
};

export const configB = {
  name: 'Module B',
  version: '1.0.0',
  dependency: configA.name
};