import {
  BadRequestException,
  Controller,
  Headers,
  HttpCode,
  Post,
  Req,
} from '@nestjs/common';
import { Request } from 'express';
import { BillingService } from '../billing.service';
import { StripeBillingService } from '../stripe/stripe-billing.service';

@Controller('webhooks')
export class StripeWebhookController {
  constructor(
    private readonly billingService: BillingService,
    private readonly stripeBilling: StripeBillingService,
  ) {}

  @Post('stripe')
  @HttpCode(200)
  async handleStripeWebhook(
    @Req() req: Request,
    @Headers('stripe-signature') signature: string,
  ) {
    if (!signature) {
      throw new BadRequestException('Missing stripe-signature header');
    }

    const rawBody = (req as Request & { body?: Buffer }).body;
    if (!rawBody || !Buffer.isBuffer(rawBody)) {
      throw new BadRequestException(
        'Stripe webhook requires raw body parser on /webhooks/stripe',
      );
    }

    const event = this.stripeBilling.constructWebhookEvent(rawBody, signature);
    await this.billingService.handleStripeEvent(event);
    return { received: true };
  }
}
