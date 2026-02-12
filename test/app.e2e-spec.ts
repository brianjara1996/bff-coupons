import { Test, TestingModule } from '@nestjs/testing';
import { HttpException, HttpStatus, INestApplication } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Typings, csrfToken } from '@tiimiit-nestjs-toolkit/paas';
import { AuthAzureGuard } from '@tiimiit-nestjs-toolkit/auth-azure';
import { cleanAllMock, createMock } from '@tiimiit-nestjs-toolkit/test-utils';
import request from 'supertest';
import { URL } from 'url';
import * as path from 'path';
import * as fs from 'fs';
import axios from 'axios';

import { AppModule } from '../src/app.module';

const readFixtureFile = (filePath: string) => {
  const absolutePath = path.resolve(__dirname, filePath);
  const fileContents = fs.readFileSync(absolutePath, 'utf8');
  return JSON.parse(fileContents);
};

jest.setTimeout(80000);
describe('AppController (e2e)', () => {
  let app: INestApplication;
  let appConfig: Typings.AppConfig;

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideGuard(AuthAzureGuard)
      .useValue({ canActivate: () => true })
      .compile();

    app = moduleRef.createNestApplication();
    appConfig = app.get<ConfigService>(ConfigService)['internalConfig']['config'];
    app.use(csrfToken(appConfig.server.csrf));
    await app.init();
  });

  afterEach(async () => {
    cleanAllMock();
  });

  afterAll(async () => {
    await app.close();
  });

  it('(GET) /health/liveness', async () => {
    return request(app.getHttpServer()).get('/health/liveness').expect(200).expect({
      status: 'up',
    });
  });

  it('(GET) /health/readiness', async () => {
    const urlNestjsAPI = new URL(appConfig.services.nestjsAPI.url);
    createMock({
      url: `${urlNestjsAPI.origin}${appConfig.services.nestjsAPI.healthPath}`,
      method: 'get',
      statusCode: 200,
      responseBody: readFixtureFile('../fixtures/nestjsAPI/health-response-200.json'),
    });
    return request(app.getHttpServer()).get('/health/readiness').expect(200);
  });

  it('(GET) /coupon', async () => {
    createMock({
      url: 'http://test.com/mock',
      queryParams: {
        param1: 1,
        param2: 2,
      },
      method: 'get',
      statusCode: 200,
      responseBody: { coupons: [{}, {}] },
    });

    return request(app.getHttpServer())
      .get('/coupon?param1=1&param2=2')
      .expect(200)
      .expect({ coupons: [{ coupon_type: 'AMEX' }, { coupon_type: 'AMEX' }] });
  });

  it('(GET) /coupon fail', async () => {
    createMock({
      url: 'http://test.com/mock',
      queryParams: {
        param1: 1,
        param2: 3,
      },
      method: 'get',
      statusCode: 400,
      responseBody: {},
    });

    return request(app.getHttpServer())
      .get('/coupon?param1=1&param2=3')
      .expect(200)
      .expect({ coupons: [] });
  });
});
