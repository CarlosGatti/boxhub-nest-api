import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
  Req,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import type { Request } from 'express';
import { JwtAuthGuard } from '../../../core/auth/guards/jwt-auth.guard';
import { DefinedAppHttpGuard } from '../../defined-instagram/guards/defined-app-http.guard';
import { GalleryPublicService } from '../services/gallery-public.service';
import { GalleryService } from '../services/gallery.service';
import { GalleryUploadService } from '../services/gallery-upload.service';
import { OrgFormsService } from '../services/org-forms.service';
import { GeoService } from '../services/geo.service';

const uploadOptions = {
  storage: memoryStorage(),
  limits: { fileSize: 12 * 1024 * 1024 },
};

@Controller('v1/geo')
export class V1GeoController {
  constructor(private readonly geoService: GeoService) {}

  @Get('us-states')
  searchUsStates(@Query('q') q?: string) {
    return this.geoService.searchUsStates(q);
  }
}

@Controller('v1/organizations/:slug/gallery')
export class V1OrgGalleryPublicController {
  constructor(private readonly galleryPublic: GalleryPublicService) {}

  @Get('posts')
  listPosts(
    @Param('slug') slug: string,
    @Query('tag') tag?: string,
    @Query('state') state?: string,
    @Query('q') q?: string,
    @Query('page') page?: string,
    @Query('per_page') per_page?: string,
  ) {
    return this.galleryPublic.listPosts(slug, { tag, state, q, page, per_page });
  }

  @Get('posts/:id')
  getPost(@Param('slug') slug: string, @Param('id', ParseUUIDPipe) id: string) {
    return this.galleryPublic.getPost(slug, id);
  }

  @Get('tags')
  listTags(@Param('slug') slug: string) {
    return this.galleryPublic.listTags(slug);
  }
}

@Controller('v1/organizations/:slug/forms')
export class V1OrgFormsPublicController {
  constructor(private readonly formsService: OrgFormsService) {}

  @Get('production_event')
  getProductionEventSchema(@Param('slug') slug: string) {
    return this.formsService.getFormSchema(slug, 'production_event');
  }

  @Post('contact/submissions')
  submitContact(
    @Param('slug') slug: string,
    @Body() body: Record<string, unknown>,
    @Req() req: Request,
  ) {
    return this.formsService.submitContact(slug, body, req);
  }

  @Post('production_event/submissions')
  submitProductionEvent(
    @Param('slug') slug: string,
    @Body() body: Record<string, unknown>,
    @Req() req: Request,
  ) {
    return this.formsService.submitProductionEvent(slug, body, req);
  }
}

@Controller('v1/admin/organizations/:slug/gallery')
@UseGuards(JwtAuthGuard, DefinedAppHttpGuard)
export class V1OrgGalleryAdminController {
  constructor(
    private readonly galleryService: GalleryService,
    private readonly uploadService: GalleryUploadService,
  ) {}

  @Get('posts')
  listPosts(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Query('page') page?: string,
    @Query('per_page') per_page?: string,
    @Query('status') status?: string,
  ) {
    return this.galleryService.listPostsAdmin(req.user.id, slug, {
      page,
      per_page,
      status,
    });
  }

  @Post('posts')
  createPost(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Body() body: Record<string, unknown>,
  ) {
    return this.galleryService.createPost(req.user.id, slug, body as never);
  }

  @Get('posts/:id')
  getPost(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.galleryService.getPostAdmin(req.user.id, slug, id);
  }

  @Patch('posts/:id')
  updatePost(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: Record<string, unknown>,
  ) {
    return this.galleryService.updatePost(req.user.id, slug, id, body as never);
  }

  @Delete('posts/:id')
  deletePost(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.galleryService.deletePost(req.user.id, slug, id);
  }

  @Post('posts/:id/media')
  @UseInterceptors(FilesInterceptor('files', 20, uploadOptions))
  uploadMedia(
    @Req() req: { user: { id: number } } & Request,
    @Param('slug') slug: string,
    @Param('id', ParseUUIDPipe) id: string,
    @UploadedFiles() files: Express.Multer.File[],
  ) {
    return this.uploadService.uploadMedia(req.user.id, slug, id, files, req);
  }

  @Patch('posts/:id/media/reorder')
  reorderMedia(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: { media_ids: string[] },
  ) {
    if (!body.media_ids?.length) {
      return this.galleryService.reorderMedia(req.user.id, slug, id, []);
    }
    return this.galleryService.reorderMedia(
      req.user.id,
      slug,
      id,
      body.media_ids,
    );
  }

  @Delete('media/:mediaId')
  deleteMedia(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Param('mediaId', ParseUUIDPipe) mediaId: string,
  ) {
    return this.galleryService.deleteMedia(req.user.id, slug, mediaId);
  }

  @Get('tags')
  listTags(@Req() req: { user: { id: number } }, @Param('slug') slug: string) {
    return this.galleryService.listTagsAdmin(req.user.id, slug);
  }

  @Post('tags')
  createTag(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Body() body: { slug: string; label: string },
  ) {
    return this.galleryService.createTagAdmin(req.user.id, slug, body);
  }
}

@Controller('v1/admin/organizations/:slug/forms')
@UseGuards(JwtAuthGuard, DefinedAppHttpGuard)
export class V1OrgFormsAdminController {
  constructor(private readonly formsService: OrgFormsService) {}

  @Get('contact/submissions')
  listContact(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Query('page') page?: string,
    @Query('per_page') per_page?: string,
    @Query('status') status?: string,
  ) {
    return this.formsService.listSubmissionsAdmin(req.user.id, slug, 'contact', {
      page,
      per_page,
      status,
    });
  }

  @Get('contact/submissions/:id')
  getContact(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.formsService.getSubmissionAdmin(req.user.id, slug, 'contact', id);
  }

  @Patch('contact/submissions/:id')
  patchContact(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: { status?: string },
  ) {
    return this.formsService.patchSubmissionAdmin(
      req.user.id,
      slug,
      'contact',
      id,
      body,
    );
  }

  @Get('production_event/submissions')
  listProductionEvent(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Query('page') page?: string,
    @Query('per_page') per_page?: string,
    @Query('status') status?: string,
  ) {
    return this.formsService.listSubmissionsAdmin(
      req.user.id,
      slug,
      'production_event',
      { page, per_page, status },
    );
  }

  @Get('production_event/submissions/:id')
  getProductionEvent(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Param('id', ParseUUIDPipe) id: string,
  ) {
    return this.formsService.getSubmissionAdmin(
      req.user.id,
      slug,
      'production_event',
      id,
    );
  }

  @Patch('production_event/submissions/:id')
  patchProductionEvent(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: { status?: string },
  ) {
    return this.formsService.patchSubmissionAdmin(
      req.user.id,
      slug,
      'production_event',
      id,
      body,
    );
  }
}
