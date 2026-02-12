import { INestApplication } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { ConfigModule, ConfigService } from '@nestjs/config';
import {
  FormatService,
  LoggingModule,
  ObservabilityInterceptor,
  ObservabilityModule,
} from '@tiimiit-nestjs-toolkit/paas';
import { HttpClientModule } from '@tiimiit-nestjs-toolkit/http-client';

import { AppController } from '../app.controller';
import { AppService } from '../app.service';

import { config, validationSchema } from '../config';
import { AuthAzureGuard } from '@tiimiit-nestjs-toolkit/auth-azure';
import { any } from 'joi';

jest.setTimeout(80000);
describe('AppController', () => {
  let app: INestApplication;
  let controller: AppController;
  let configService: ConfigService;

  beforeEach(async () => {
    const moduleRef: TestingModule = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({
          envFilePath: '.env.test',
          ignoreEnvFile: false,
          load: [config],
          isGlobal: true,
          validationSchema,
        }),
        LoggingModule,
        ObservabilityModule,
        HttpClientModule,
      ],
      controllers: [AppController],
      providers: [
        AppService,
        FormatService,
        {
          provide: APP_INTERCEPTOR,
          useClass: ObservabilityInterceptor,
        },
      ],
    })
      .overrideGuard(AuthAzureGuard)
      .useValue({ canActivate: () => true })
      .compile();

    app = moduleRef.createNestApplication();
    controller = moduleRef.get<AppController>(AppController);
    configService = moduleRef.get<ConfigService>(ConfigService);

    await app.init();
  });

  afterEach(async () => {
    await app.close();
  });

  it('should be defined', async () => {
    expect(controller).toBeDefined();
  });
/*
  it('should return "Hello World!"', async () => {
    expect(controller.getCoupons("")).toBe(any);
  });*/
  
});
