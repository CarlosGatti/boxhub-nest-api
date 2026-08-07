import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  ParseUUIDPipe,
  Patch,
  Post,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../../../core/auth/guards/jwt-auth.guard';
import { DefinedAppHttpGuard } from '../guards/defined-app-http.guard';
import {
  CreateInstagramFeedItemDto,
  ReorderInstagramFeedItemsDto,
  UpdateInstagramFeedItemDto,
} from '../dto/instagram-feed-item.dto';
import {
  InstagramFeedStatusDto,
  UpdateInstagramSettingsDto,
} from '../dto/instagram-settings.dto';
import { InstagramFeedService } from '../services/instagram-feed.service';
import { InstagramManualItemsService } from '../services/instagram-manual-items.service';

@Controller('organizations/:organizationId/integrations/instagram')
@UseGuards(JwtAuthGuard, DefinedAppHttpGuard)
export class InstagramIntegrationController {
  constructor(
    private readonly feedService: InstagramFeedService,
    private readonly itemsService: InstagramManualItemsService,
  ) {}

  @Get()
  async getStatus(
    @Req() req: { user: { id: number } },
    @Param('organizationId', ParseIntPipe) organizationId: number,
  ): Promise<InstagramFeedStatusDto> {
    return this.feedService.getFeedStatus(req.user.id, organizationId);
  }

  @Patch()
  async updateSettings(
    @Req() req: { user: { id: number } },
    @Param('organizationId', ParseIntPipe) organizationId: number,
    @Body() body: UpdateInstagramSettingsDto,
  ): Promise<InstagramFeedStatusDto> {
    return this.feedService.updateSettings(req.user.id, organizationId, body);
  }

  @Post('items')
  async createItem(
    @Req() req: { user: { id: number } },
    @Param('organizationId', ParseIntPipe) organizationId: number,
    @Body() body: CreateInstagramFeedItemDto,
  ) {
    return this.itemsService.createItem(req.user.id, organizationId, body);
  }

  @Patch('items/:itemId')
  async updateItem(
    @Req() req: { user: { id: number } },
    @Param('organizationId', ParseIntPipe) organizationId: number,
    @Param('itemId', ParseUUIDPipe) itemId: string,
    @Body() body: UpdateInstagramFeedItemDto,
  ) {
    return this.itemsService.updateItem(
      req.user.id,
      organizationId,
      itemId,
      body,
    );
  }

  @Delete('items/:itemId')
  async deleteItem(
    @Req() req: { user: { id: number } },
    @Param('organizationId', ParseIntPipe) organizationId: number,
    @Param('itemId', ParseUUIDPipe) itemId: string,
  ) {
    return this.itemsService.deleteItem(req.user.id, organizationId, itemId);
  }

  @Put('items/reorder')
  async reorderItems(
    @Req() req: { user: { id: number } },
    @Param('organizationId', ParseIntPipe) organizationId: number,
    @Body() body: ReorderInstagramFeedItemsDto,
  ) {
    return this.itemsService.reorderItems(req.user.id, organizationId, body);
  }
}
