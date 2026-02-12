import { initDockerCompose } from '@tiimiit-nestjs-toolkit/test-utils';
import * as path from 'path';

const services = ['opensearch-node'];
const composeFilePath = path.resolve(__dirname, '.');

module.exports = initDockerCompose(services, composeFilePath);
