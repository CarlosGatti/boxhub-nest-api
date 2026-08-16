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
  UploadedFile,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import type { Request } from 'express';
import { JwtAuthGuard } from '../../../core/auth/guards/jwt-auth.guard';
import { DefinedAppHttpGuard } from '../../defined-instagram/guards/defined-app-http.guard';
import { CatalogSanityService } from '../services/catalog-sanity.service';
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

@Controller('v1/admin/organizations/:slug/catalog')
@UseGuards(JwtAuthGuard, DefinedAppHttpGuard)
export class V1OrgCatalogAdminController {
  constructor(private readonly catalog: CatalogSanityService) {}

  @Get('meta')
  getMeta(@Req() req: { user: { id: number } }, @Param('slug') slug: string) {
    return this.catalog.getMeta(req.user.id, slug);
  }

  @Get('stats')
  getStats(@Req() req: { user: { id: number } }, @Param('slug') slug: string) {
    return this.catalog.getStats(req.user.id, slug);
  }

  @Get('products')
  listProducts(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
  ) {
    return this.catalog.listProducts(req.user.id, slug);
  }

  @Post('products')
  createProduct(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Body() body: Record<string, unknown>,
  ) {
    return this.catalog.createProduct(req.user.id, slug, body || {});
  }

  @Get('products/:id')
  getProduct(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Param('id') id: string,
  ) {
    return this.catalog.getProduct(req.user.id, slug, id);
  }

  @Patch('products/:id')
  updateProduct(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Param('id') id: string,
    @Body() body: Record<string, unknown>,
  ) {
    return this.catalog.updateProduct(req.user.id, slug, id, body || {});
  }

  @Post('products/:id/image')
  @UseInterceptors(FileInterceptor('file', uploadOptions))
  uploadImage(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Param('id') id: string,
    @UploadedFile() file: Express.Multer.File,
    @Body() body: { dataUrl?: string; filename?: string },
  ) {
    return this.catalog.uploadImage(req.user.id, slug, id, {
      file,
      dataUrl: body?.dataUrl,
      filename: body?.filename,
    });
  }

  @Get('collections')
  listCollections(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
  ) {
    return this.catalog.listCollections(req.user.id, slug);
  }

  @Post('collections')
  createCollection(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Body() body: Record<string, unknown>,
  ) {
    return this.catalog.createCollection(req.user.id, slug, body || {});
  }

  @Get('collections/:id')
  getCollection(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Param('id') id: string,
  ) {
    return this.catalog.getCollection(req.user.id, slug, id);
  }

  @Patch('collections/:id')
  updateCollection(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Param('id') id: string,
    @Body() body: Record<string, unknown>,
  ) {
    return this.catalog.updateCollection(req.user.id, slug, id, body || {});
  }

  @Delete('collections/:id')
  deleteCollection(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Param('id') id: string,
  ) {
    return this.catalog.deleteCollection(req.user.id, slug, id);
  }

  @Post('collections/:id/image')
  @UseInterceptors(FileInterceptor('file', uploadOptions))
  uploadCollectionImage(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Param('id') id: string,
    @UploadedFile() file: Express.Multer.File,
    @Body() body: { dataUrl?: string; filename?: string },
  ) {
    return this.catalog.uploadTaxonomyImage(req.user.id, slug, 'collection', id, {
      file,
      dataUrl: body?.dataUrl,
      filename: body?.filename,
    });
  }

  @Get('categories')
  listCategories(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
  ) {
    return this.catalog.listCategories(req.user.id, slug);
  }

  @Post('categories')
  createCategory(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Body() body: Record<string, unknown>,
  ) {
    return this.catalog.createCategory(req.user.id, slug, body || {});
  }

  @Get('categories/:id')
  getCategory(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Param('id') id: string,
  ) {
    return this.catalog.getCategory(req.user.id, slug, id);
  }

  @Patch('categories/:id')
  updateCategory(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Param('id') id: string,
    @Body() body: Record<string, unknown>,
  ) {
    return this.catalog.updateCategory(req.user.id, slug, id, body || {});
  }

  @Delete('categories/:id')
  deleteCategory(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Param('id') id: string,
  ) {
    return this.catalog.deleteCategory(req.user.id, slug, id);
  }

  @Post('categories/:id/image')
  @UseInterceptors(FileInterceptor('file', uploadOptions))
  uploadCategoryImage(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Param('id') id: string,
    @UploadedFile() file: Express.Multer.File,
    @Body() body: { dataUrl?: string; filename?: string },
  ) {
    return this.catalog.uploadTaxonomyImage(req.user.id, slug, 'category', id, {
      file,
      dataUrl: body?.dataUrl,
      filename: body?.filename,
    });
  }

  @Get('manufacturers')
  listManufacturers(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
  ) {
    return this.catalog.listManufacturers(req.user.id, slug);
  }

  @Post('manufacturers')
  createManufacturer(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Body() body: Record<string, unknown>,
  ) {
    return this.catalog.createManufacturer(req.user.id, slug, body || {});
  }

  @Get('manufacturers/:id')
  getManufacturer(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Param('id') id: string,
  ) {
    return this.catalog.getManufacturer(req.user.id, slug, id);
  }

  @Patch('manufacturers/:id')
  updateManufacturer(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Param('id') id: string,
    @Body() body: Record<string, unknown>,
  ) {
    return this.catalog.updateManufacturer(req.user.id, slug, id, body || {});
  }

  @Delete('manufacturers/:id')
  deleteManufacturer(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Param('id') id: string,
  ) {
    return this.catalog.deleteManufacturer(req.user.id, slug, id);
  }

  @Post('manufacturers/:id/image')
  @UseInterceptors(FileInterceptor('file', uploadOptions))
  uploadManufacturerImage(
    @Req() req: { user: { id: number } },
    @Param('slug') slug: string,
    @Param('id') id: string,
    @UploadedFile() file: Express.Multer.File,
    @Body() body: { dataUrl?: string; filename?: string },
  ) {
    return this.catalog.uploadTaxonomyImage(
      req.user.id,
      slug,
      'manufacturer',
      id,
      {
        file,
        dataUrl: body?.dataUrl,
        filename: body?.filename,
      },
    );
  }
}
