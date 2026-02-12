import { closeDockerCompose } from '@tiimiit-nestjs-toolkit/test-utils';
module.exports = closeDockerCompose({ removeVolumes: true });
