import { getSkipHealthChecks, Typings } from '@tiimiit-nestjs-toolkit/paas';
import { registerAs } from '@nestjs/config';

import * as PACKAGE_JSON from '../../package.json';

export default registerAs(
  'config',
  (): Typings.AppConfig => ({
    project: {
      apiPrefix: process.env.API_PREFIX,
      name: PACKAGE_JSON.name,
      version: PACKAGE_JSON.version,
      description: PACKAGE_JSON.description,
      author: PACKAGE_JSON.author,
      repository: PACKAGE_JSON.repository,
      bugs: PACKAGE_JSON.bugs,
      homepage: PACKAGE_JSON.homepage,
      documentation: PACKAGE_JSON.seed.documentation,
    },
    server: {
      isProd: process.env.NODE_ENV === 'production',
      appStage: process.env.APP_STAGE,
      port: parseInt(process.env.PORT, 10) || 8080,
      context: process.env.CONTEXT || 'v1',
      origins: process.env.ORIGINS ? process.env.ORIGINS.split(',') : '*',
      allowedHeaders: process.env.ALLOWED_HEADERS,
      allowedMethods: process.env.ALLOWED_METHODS,
      propagateHeaders: process.env.PROPAGATE_HEADERS
        ? process.env.PROPAGATE_HEADERS.split(',')
        : [],
      corsEnabled: process.env.CORS_ENABLED.toLowerCase() === 'true',
      corsCredentials: process.env.CORS_CREDENTIALS.toLowerCase() === 'true',
      csrf: {
        secret: process.env.CSRF_SECRET,
      },
    },
    health: {
      skipChecks: getSkipHealthChecks(process.env.SKIP_HEALTH_CHECKS),
    },
    swagger: {
      path: process.env.SWAGGER_PATH || 'docs',
      enabled: process.env.SWAGGER_ENABLED.toLowerCase() === 'true',
    },
    tracing: {
      resourceAttributes: {
        serviceName: `${PACKAGE_JSON.name}`,
        version: PACKAGE_JSON.version,
        'service.namespace': `${process.env.API_PREFIX}`,
        'deployment.environment': process.env.APP_STAGE,
      },
      exporter: {
        url: process.env.TRACING_ENDPOINT,
      },
    },
    observability: {
      client: 'opensearch',
      indexDate: true,
      name: `${process.env.OBSERVABILITY_INDEX_NAME}-${process.env.APP_STAGE}`,
      node: process.env.OBSERVABILITY_NODE,
      redact: {
        paths: process.env.OBSERVABILITY_DOCUMENT_OBFUSCATE
          ? process.env.OBSERVABILITY_DOCUMENT_OBFUSCATE.split(',')
          : [],
      },
      auth: {
        username: `${process.env.OBSERVABILITY_NODE_USERNAME}`,
        password: `${process.env.OBSERVABILITY_NODE_PASSWORD}`,
      },
    },
    logger: {
      redact: {
        paths: process.env.LOG_OBFUSCATE ? process.env.LOG_OBFUSCATE.split(',') : [],
      },
      excludeContentType: process.env.LOG_EXCLUDE_CONTENT_TYPE
        ? process.env.LOG_EXCLUDE_CONTENT_TYPE.split(',')
        : [],
    },
    params: {
      MS_AMEX_COUPONS_URL: process.env.MS_AMEX_COUPONS_URL,
      MS_MASTERCARD_COUPONS_URL: process.env.MS_MASTERCARD_COUPONS_URL,      
      MS_VISA_COUPONS_URL: process.env.MS_VISA_COUPONS_URL,
      MS_VISA_PRISMA_COUPONS_URL: process.env.MS_VISA_PRISMA_COUPONS_URL,
    },
    authAzure: {
      clientID: process.env.AZURE_AD_CLIENT_ID,
      tenantID: process.env.AZURE_AD_TENANT_ID,
      scopes: process.env.AZURE_AD_SCOPES.split(','),
    },
    services: {
      nestjsAPI: {
        url: process.env.NESTJS_API_URL,
        healthPath: process.env.NESTJS_API_URL_LIVENESS,
      },
    },
  }),
);
