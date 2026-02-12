import { Module } from '@nestjs/common';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { ConfigModule } from '@nestjs/config';
import { ArchetypeModule } from '@tiimiit-nestjs-toolkit/archetype';
import {
  HealthModule,
  TracingModule,
  TracingInterceptor,
  LoggingModule,
  LoggingInterceptor,
  ObservabilityInterceptor,
  ObservabilityModule,
  FormatService,
  ResponseInterceptor,
} from '@tiimiit-nestjs-toolkit/paas';
import { AuthAzureModule } from '@tiimiit-nestjs-toolkit/auth-azure';
import { HttpClientModule, HttpClientInterceptor } from '@tiimiit-nestjs-toolkit/http-client';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { config, environments, validationSchema } from './config';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: environments[`${process.env.NODE_ENV}`],
      ignoreEnvFile: process.env.NODE_ENV === 'production' || false,
      load: [config],
      isGlobal: true,
      validationSchema,
    }),
    ArchetypeModule,
    HealthModule,
    TracingModule,
    LoggingModule,
    ObservabilityModule,
    HttpClientModule,
    AuthAzureModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    FormatService,
    {
      provide: APP_INTERCEPTOR,
      useClass: TracingInterceptor,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: LoggingInterceptor,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: ObservabilityInterceptor,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: ResponseInterceptor,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: HttpClientInterceptor,
    },
  ],
})
export class AppModule {}
