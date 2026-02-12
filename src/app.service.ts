import { Inject, Injectable } from '@nestjs/common';
import { ConfigType } from '@nestjs/config';
import { LoggingService, FormatService } from '@tiimiit-nestjs-toolkit/paas';
import { HttpClientService } from '@tiimiit-nestjs-toolkit/http-client';
import { config } from './config';

@Injectable()
export class AppService {
  constructor(
    @Inject(config.KEY) private appConfig: ConfigType<typeof config>,
    @Inject(LoggingService) private logger: LoggingService,
    @Inject(FormatService) private formatService: FormatService,
    private readonly httpClient: HttpClientService,
  ) { }

  async getCoupons(query: any, authorization?: string): Promise<any[]> {
    const coupons_url = [];

    coupons_url.push(['AMEX', this.appConfig.params.MS_AMEX_COUPONS_URL]);
    coupons_url.push(['MASTER', this.appConfig.params.MS_MASTERCARD_COUPONS_URL]);
    coupons_url.push(['VISA', this.appConfig.params.MS_VISA_COUPONS_URL]);
    coupons_url.push(['VISAPRISMA', this.appConfig.params.MS_VISA_PRISMA_COUPONS_URL]);

    const promises = [];
    coupons_url.forEach((key_url) => {
      promises.push(
        new Promise(async (resolve, reject) => {
          try {
            const url = key_url[1];

            const { data, status } = await this.httpClient.get(url, {
              params: query,
              headers: {
                Authorization: authorization,  
              },
            });

            if (status == 200) {
              resolve({ type: key_url[0], data: data });
            } else {
              resolve({ error: data });
            }
          } catch (e) {
            console.log(e);
            resolve({ error: e });
          }
        }),
      );
    });
    const results = await Promise.all(promises);
    const coupons = [];
    results.forEach((responseCoupons) => {
      if (
        !('error' in responseCoupons) &&
        'data' in responseCoupons &&
        'coupons' in responseCoupons['data']
      ) {
        responseCoupons['data']['coupons'].forEach((coupon) => {
          coupon['coupon_type'] = responseCoupons['type'];
          coupons.push(coupon);
        });
      }
    });

    return coupons;
  }
}
