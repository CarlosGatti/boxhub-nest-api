import { BadRequestException, Injectable } from '@nestjs/common';
import { existsSync } from 'fs';
import { mkdir, writeFile } from 'fs/promises';
import { join, extname } from 'path';
import { randomUUID } from 'crypto';
import type { Request } from 'express';
import sharp from 'sharp';
import { deleteUploadByUrl } from '../../../core/utils/upload-delete.util';
import { GalleryService } from './gallery.service';
import { OrgSiteContextService } from './org-site-context.service';

const MAX_IMAGE_SIZE = 12 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const FULL_MAX_WIDTH = 2400;
const THUMB_MAX_WIDTH = 800;
const QUALITY = 85;

const SAFE_IMAGE_EXTENSIONS: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
};

@Injectable()
export class GalleryUploadService {
  constructor(
    private readonly context: OrgSiteContextService,
    private readonly galleryService: GalleryService,
  ) {}

  getPublicBaseUrl(req?: Request): string {
    const base = process.env.PUBLIC_API_URL;
    if (base) return base.replace(/\/$/, '');
    if (req?.headers?.host) {
      const proto = req.headers['x-forwarded-proto'] || 'http';
      return `${proto}://${req.headers.host}`;
    }
    return 'http://localhost:3000';
  }

  validateImageFile(file: Express.Multer.File): void {
    if (!file?.buffer) throw new BadRequestException('No file uploaded');
    if (file.size > MAX_IMAGE_SIZE) {
      throw new BadRequestException(
        `File size exceeds ${MAX_IMAGE_SIZE / 1024 / 1024}MB limit`,
      );
    }
    if (!ALLOWED_IMAGE_TYPES.includes(file.mimetype)) {
      throw new BadRequestException(
        `Invalid file type. Allowed: ${ALLOWED_IMAGE_TYPES.join(', ')}`,
      );
    }
  }

  async uploadMedia(
    userId: number,
    orgSlug: string,
    postId: string,
    files: Express.Multer.File[],
    req?: Request,
  ) {
    if (!files?.length) throw new BadRequestException('files[] is required');
    const org = await this.context.assertAdminBySlug(userId, orgSlug);
    await this.galleryService.getPostAdmin(userId, orgSlug, postId);

    for (const file of files) this.validateImageFile(file);

    const startPosition = await this.galleryService.assertMediaCapacity(
      postId,
      files.length,
    );

    const records = [];
    for (const file of files) {
      records.push(await this.processAndStore(org.id, postId, file, req));
    }

    const created = await this.galleryService.attachMediaRecords(
      org.id,
      postId,
      records,
      startPosition,
    );

    return {
      data: created.map((m) => ({
        id: m.id,
        position: m.position,
        url: m.url,
        thumb_url: m.thumbUrl,
        alt: m.alt,
        width: m.width,
        height: m.height,
        mime: m.mime,
      })),
    };
  }

  private normalizeImageExt(mimetype: string, originalName?: string): string {
    const ext = SAFE_IMAGE_EXTENSIONS[mimetype];
    if (ext) return ext;
    const fromName = originalName ? extname(originalName).toLowerCase() : '';
    if (['.jpg', '.jpeg', '.png', '.webp'].includes(fromName)) return fromName;
    return '.jpg';
  }

  private async processAndStore(
    organizationId: number,
    postId: string,
    file: Express.Multer.File,
    req?: Request,
  ) {
    const ext = this.normalizeImageExt(file.mimetype, file.originalname);
    const baseName = randomUUID();
    const relPath = join('org-gallery', String(organizationId), postId);
    const dirPath = join(process.cwd(), 'uploads', relPath);
    if (!existsSync(dirPath)) {
      await mkdir(dirPath, { recursive: true, mode: 0o755 });
    }

    const image = sharp(file.buffer);
    const metadata = await image.metadata();
    const width = metadata.width ?? null;
    const height = metadata.height ?? null;

    const fullBuffer = await sharp(file.buffer)
      .resize(FULL_MAX_WIDTH, null, {
        fit: 'inside',
        withoutEnlargement: true,
      })
      .toBuffer({ resolveWithObject: true });

    const fullExt = ext === '.png' ? '.png' : '.webp';
    const fullName = `${baseName}${fullExt}`;
    const fullPath = join(dirPath, fullName);
    await writeFile(fullPath, fullBuffer.data);

    const thumbBuffer = await sharp(file.buffer)
      .resize(THUMB_MAX_WIDTH, null, {
        fit: 'inside',
        withoutEnlargement: true,
      })
      .webp({ quality: QUALITY })
      .toBuffer();

    const thumbName = `${baseName}-thumb.webp`;
    const thumbPath = join(dirPath, thumbName);
    await writeFile(thumbPath, thumbBuffer);

    const baseUrl = this.getPublicBaseUrl(req);
    const storageKey = join(relPath, fullName);
    const url = `${baseUrl}/uploads/${relPath}/${fullName}`.replace(/\\/g, '/');
    const thumbUrl = `${baseUrl}/uploads/${relPath}/${thumbName}`.replace(/\\/g, '/');

    return {
      mime: file.mimetype,
      storageKey,
      url,
      thumbUrl,
      width: fullBuffer.info.width ?? width ?? undefined,
      height: fullBuffer.info.height ?? height ?? undefined,
      bytes: fullBuffer.data.length,
    };
  }

  async deleteMediaFiles(url: string, thumbUrl: string) {
    await deleteUploadByUrl(url);
    if (thumbUrl !== url) {
      await deleteUploadByUrl(thumbUrl);
    }
  }
}
