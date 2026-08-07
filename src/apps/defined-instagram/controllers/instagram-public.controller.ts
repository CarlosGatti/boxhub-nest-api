import { Controller, Get, Param } from '@nestjs/common';
import { InstagramPublicFeedDto } from '../dto/instagram-public-response.dto';
import { InstagramPublicService } from '../services/instagram-public.service';

@Controller('public/organizations')
export class InstagramPublicController {
  constructor(private readonly publicService: InstagramPublicService) {}

  @Get(':slug/instagram')
  async getPublicInstagramFeed(
    @Param('slug') slug: string,
  ): Promise<InstagramPublicFeedDto> {
    return this.publicService.getPublicFeedByOrganizationSlug(slug);
  }
}
