// Esteira Jenkins (roqueos-ecosystem, docs/planos/2026-12-19-esteira-jenkins.md).
// Gate igual ao job verificar do ci.yml: dependencias do lockfile e yarn verificar.
@Library('roqueos@feat/shield-sast-dast') _
roqueosPipeline(stack: 'node', gate: 'yarn install --frozen-lockfile --ignore-scripts && yarn verificar', principal: 'main',
  dast: ['https://roqueos.com.br/'], dastEmBranch: true, dastFixture: '.roqueos-shield/teste/dast-high.json')
