import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { InvoiceChatbotService } from './invoice-chatbot.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('invoice-chatbot')
export class InvoiceChatbotController {
  constructor(private readonly chatbotService: InvoiceChatbotService) {}

  @Post('chat')
  async chat(@Body() body: { message: string }) {
    return this.chatbotService.chat(body.message);
  }
}
