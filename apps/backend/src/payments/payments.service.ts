import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Stripe from 'stripe';
import { createApiResponse } from '@monorepo/shared';

@Injectable()
export class PaymentsService {
  private stripe: Stripe;

  constructor(private configService: ConfigService) {
    this.stripe = new Stripe(this.configService.get('STRIPE_SECRET_KEY'), {
      apiVersion: '2023-08-16',
    });
  }

  async createPaymentIntent(amount: number, currency: string = 'usd') {
    try {
      const paymentIntent = await this.stripe.paymentIntents.create({
        amount: amount * 100, // Stripe expects cents
        currency,
        automatic_payment_methods: {
          enabled: true,
        },
      });

      return createApiResponse(
        true,
        {
          clientSecret: paymentIntent.client_secret,
          paymentIntentId: paymentIntent.id,
        },
        'Payment intent created successfully'
      );
    } catch (error) {
      return createApiResponse(false, null, 'Failed to create payment intent', error.message);
    }
  }

  async confirmPayment(paymentIntentId: string) {
    try {
      const paymentIntent = await this.stripe.paymentIntents.confirm(paymentIntentId);

      return createApiResponse(
        true,
        {
          status: paymentIntent.status,
          amount: paymentIntent.amount / 100,
          currency: paymentIntent.currency,
        },
        'Payment confirmed successfully'
      );
    } catch (error) {
      return createApiResponse(false, null, 'Failed to confirm payment', error.message);
    }
  }

  async getPaymentStatus(paymentIntentId: string) {
    try {
      const paymentIntent = await this.stripe.paymentIntents.retrieve(paymentIntentId);

      return createApiResponse(
        true,
        {
          status: paymentIntent.status,
          amount: paymentIntent.amount / 100,
          currency: paymentIntent.currency,
          created: new Date(paymentIntent.created * 1000).toISOString(),
        },
        'Payment status retrieved successfully'
      );
    } catch (error) {
      return createApiResponse(false, null, 'Failed to retrieve payment status', error.message);
    }
  }

  async webhook(body: any, signature: string) {
    try {
      const webhookSecret = this.configService.get('STRIPE_WEBHOOK_SECRET');
      
      if (!webhookSecret) {
        throw new Error('Webhook secret not configured');
      }

      const event = this.stripe.webhooks.constructEvent(body, signature, webhookSecret);

      // Handle the event
      switch (event.type) {
        case 'payment_intent.succeeded':
          console.log('Payment succeeded:', event.data.object);
          break;
        case 'payment_intent.payment_failed':
          console.log('Payment failed:', event.data.object);
          break;
        default:
          console.log(`Unhandled event type ${event.type}`);
      }

      return createApiResponse(true, { received: true }, 'Webhook processed successfully');
    } catch (error) {
      return createApiResponse(false, null, 'Webhook processing failed', error.message);
    }
  }
}
