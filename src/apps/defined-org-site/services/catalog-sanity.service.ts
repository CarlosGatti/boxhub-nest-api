import {
  BadRequestException,
  Injectable,
  NotFoundException,
  ServiceUnavailableException,
} from '@nestjs/common';
import axios from 'axios';
import { randomUUID } from 'crypto';
import { OrgSiteContextService } from './org-site-context.service';

const CATALOG_SLUG = 'audiospectrum';
const API_VERSION = '2021-10-21';

const PRODUCT_PROJECTION = `{
  _id,
  _updatedAt,
  name,
  description,
  "active": coalesce(active, true),
  "brand": manufacturer->name,
  "brandId": manufacturer._ref,
  "category": coalesce(category[0]->name, category->name),
  "categoryId": coalesce(category[0]._ref, category._ref),
  "imageUrl": image.asset->url
}`;

const STATS_QUERY = `{
  "products": count(*[_type == "product"]),
  "productsWithImage": count(*[_type == "product" && defined(image.asset)]),
  "productsWithoutImage": count(*[_type == "product" && !defined(image.asset)]),
  "collections": count(*[_type == "collection"]),
  "categories": count(*[_type == "category"]),
  "manufacturers": count(*[_type == "manufacturer"]),
  "lastUpdated": *[_type in ["product", "collection", "category", "manufacturer"]] | order(_updatedAt desc)[0]._updatedAt,
  "byCollection": *[_type == "collection"] | order(name asc) {
    name,
    "slug": slug.current,
    "categories": count(categories),
    "products": count(*[_type == "product" && references(^.categories[]._ref)])
  },
  "recent": *[_type == "product"] | order(_updatedAt desc)[0...5]{
    _id,
    name,
    _updatedAt,
    "image": image.asset->url
  }
}`;

type CatalogMeta = {
  categories: { _id: string; name: string; slug?: string; collection?: string }[];
  brands: { _id: string; name: string }[];
};

type ProductDoc = {
  _id: string;
  _updatedAt?: string;
  name?: string;
  description?: string;
  active?: boolean;
  brand?: string;
  brandId?: string;
  category?: string;
  categoryId?: string;
  imageUrl?: string;
};

type SanityDoc = Record<string, unknown> & {
  _id: string;
  _rev?: string;
  name?: string;
};

const publishedIdOf = (id: string) => String(id || '').replace(/^drafts\./, '');
const draftIdOf = (id: string) => {
  const published = publishedIdOf(id);
  return published ? `drafts.${published}` : '';
};

const clip = (value: string, max = 160) => {
  const text = String(value || '')
    .replace(/\s+/g, ' ')
    .trim();
  if (text.length <= max) return text;
  return `${text.slice(0, max).replace(/\s+\S*$/, '')}…`;
};

@Injectable()
export class CatalogSanityService {
  constructor(private readonly context: OrgSiteContextService) {}

  private credentials() {
    const projectId = process.env.AUDIOSPECTRUM_SANITY_PROJECT_ID;
    const dataset = process.env.AUDIOSPECTRUM_SANITY_DATASET || 'production';
    const token = process.env.AUDIOSPECTRUM_SANITY_TOKEN;
    if (!projectId || !token) {
      throw new ServiceUnavailableException(
        'Product catalog is not configured (Sanity credentials missing)',
      );
    }
    return {
      dataset,
      token,
      base: `https://${projectId}.api.sanity.io/v${API_VERSION}`,
    };
  }

  private authHeaders() {
    return { Authorization: `Bearer ${this.credentials().token}` };
  }

  private async query<T>(groq: string, params: Record<string, string> = {}) {
    try {
      const { base, dataset } = this.credentials();
      const { data } = await axios.post(
        `${base}/data/query/${dataset}`,
        { query: groq, params },
        { headers: this.authHeaders() },
      );
      return data.result as T;
    } catch (error) {
      this.throwSanityError(error);
    }
  }

  private async getDocument(id: string): Promise<SanityDoc | null> {
    try {
      const { base, dataset } = this.credentials();
      const { data } = await axios.get(
        `${base}/data/doc/${dataset}/${encodeURIComponent(id)}`,
        { headers: this.authHeaders() },
      );
      return (data.documents?.[0] as SanityDoc) || null;
    } catch (error) {
      this.throwSanityError(error);
    }
  }

  private async mutate(mutations: Record<string, unknown>[]) {
    try {
      const { base, dataset } = this.credentials();
      await axios.post(
        `${base}/data/mutate/${dataset}`,
        { mutations },
        { headers: this.authHeaders() },
      );
    } catch (error) {
      this.throwSanityError(error);
    }
  }

  private async uploadAsset(
    buffer: Buffer,
    filename: string,
    contentType: string,
  ) {
    try {
      const { base, dataset } = this.credentials();
      const { data } = await axios.post(
        `${base}/assets/images/${dataset}?filename=${encodeURIComponent(filename)}`,
        buffer,
        {
          headers: {
            ...this.authHeaders(),
            'Content-Type': contentType,
          },
          maxBodyLength: Infinity,
          maxContentLength: Infinity,
        },
      );
      return data.document as { _id: string };
    } catch (error) {
      this.throwSanityError(error);
    }
  }

  private throwSanityError(error: unknown): never {
    const ax = error as {
      response?: {
        data?: { error?: { description?: string }; message?: string };
      };
      message?: string;
    };
    const message =
      ax.response?.data?.error?.description ||
      ax.response?.data?.message ||
      ax.message ||
      'Sanity catalog request failed';
    throw new BadRequestException(message);
  }

  private async assertCatalogOrg(userId: number, slug: string) {
    const org = await this.context.assertAdminBySlug(userId, slug);
    if (org.slug !== CATALOG_SLUG) {
      throw new NotFoundException(
        'Product catalog is not enabled for this organization',
      );
    }
    return org;
  }

  private toProduct(
    doc: ProductDoc | null,
    extras: { id?: string; status?: string; hasDraft?: boolean } = {},
  ) {
    if (!doc) return null;
    const id = extras.id || publishedIdOf(doc._id);
    const imageUrl = doc.imageUrl || '';
    return {
      id,
      name: String(doc.name || '').trim(),
      brand: doc.brand || '',
      brandId: doc.brandId || '',
      category: doc.category || '',
      categoryId: doc.categoryId || '',
      description: doc.description || '',
      shortDescription: clip(doc.description || ''),
      availability: 'rental',
      status: extras.status || 'published',
      active: doc.active !== false,
      hasDraft: Boolean(extras.hasDraft),
      archived: false,
      images: imageUrl
        ? [
            {
              id: `${id}-primary`,
              src: imageUrl,
              previewUrl: imageUrl,
              isPrimary: true,
              status: 'ready',
            },
          ]
        : [],
      specifications: [],
      updatedAt: doc._updatedAt || null,
    };
  }

  private foldDocuments(docs: ProductDoc[]) {
    const map = new Map<
      string,
      { id: string; published: ProductDoc | null; draft: ProductDoc | null }
    >();
    (docs || []).forEach((doc) => {
      const id = publishedIdOf(doc._id);
      const current = map.get(id) || { id, published: null, draft: null };
      if (String(doc._id).startsWith('drafts.')) current.draft = doc;
      else current.published = doc;
      map.set(id, current);
    });
    return [...map.values()].map(({ id, published, draft }) =>
      this.toProduct(draft || published, {
        id,
        status: published ? 'published' : 'draft',
        hasDraft: Boolean(draft && published),
      }),
    );
  }

  private fieldsFromInput(
    input: Record<string, unknown>,
    catalog: CatalogMeta,
  ) {
    const fields: Record<string, unknown> = {};
    if (input.name !== undefined) fields.name = String(input.name || '').trim();
    if (input.active !== undefined) fields.active = Boolean(input.active);
    if (input.description !== undefined || input.shortDescription !== undefined) {
      fields.description =
        String(input.description || input.shortDescription || '').trim() ||
        null;
    }
    if (input.categoryId || input.category) {
      const categoryId =
        String(input.categoryId || '') ||
        catalog.categories.find((item) => item.name === input.category)?._id;
      fields.category = categoryId
        ? [
            {
              _type: 'reference',
              _ref: categoryId,
              _key: categoryId.slice(0, 12),
            },
          ]
        : [];
    }
    if (input.brandId || input.brand !== undefined) {
      const brandId =
        String(input.brandId || '') ||
        catalog.brands.find((item) => item.name === input.brand)?._id ||
        null;
      fields.manufacturer = brandId
        ? { _type: 'reference', _ref: brandId }
        : null;
    }
    return fields;
  }

  private async fetchMeta(): Promise<CatalogMeta> {
    const [categories, brands] = await Promise.all([
      this.query<CatalogMeta['categories']>(
        `*[_type == "category"] | order(name asc){
          _id,
          name,
          "slug": slug.current,
          "collection": *[_type == "collection" && references(^._id)][0].name
        }`,
      ),
      this.query<CatalogMeta['brands']>(
        `*[_type == "manufacturer"] | order(name asc){ _id, name }`,
      ),
    ]);
    return {
      categories: categories || [],
      brands: brands || [],
    };
  }

  async getMeta(userId: number, slug: string): Promise<CatalogMeta> {
    await this.assertCatalogOrg(userId, slug);
    return this.fetchMeta();
  }

  async getStats(userId: number, slug: string) {
    await this.assertCatalogOrg(userId, slug);
    const data = await this.query<Record<string, unknown>>(STATS_QUERY);
    return {
      products: data?.products || 0,
      productsWithImage: data?.productsWithImage || 0,
      productsWithoutImage: data?.productsWithoutImage || 0,
      collections: data?.collections || 0,
      categories: data?.categories || 0,
      manufacturers: data?.manufacturers || 0,
      lastUpdated: data?.lastUpdated || null,
      byCollection: Array.isArray(data?.byCollection) ? data.byCollection : [],
      recent: Array.isArray(data?.recent) ? data.recent : [],
    };
  }

  async listProducts(userId: number, slug: string) {
    await this.assertCatalogOrg(userId, slug);
    const [docs, meta] = await Promise.all([
      this.query<ProductDoc[]>(
        `*[_type == "product"] | order(name asc) ${PRODUCT_PROJECTION}`,
      ),
      this.fetchMeta(),
    ]);
    const products = this.foldDocuments(docs || []).sort((a, b) =>
      (a?.name || '').localeCompare(b?.name || '', undefined, {
        sensitivity: 'base',
      }),
    );
    return { products, ...meta };
  }

  async getProduct(userId: number, slug: string, id: string) {
    await this.assertCatalogOrg(userId, slug);
    const published = publishedIdOf(id);
    const docs = await this.query<ProductDoc[]>(
      `*[_id in [$draft, $published]] ${PRODUCT_PROJECTION}`,
      { draft: draftIdOf(published), published },
    );
    const product = this.foldDocuments(docs || [])[0];
    if (!product) throw new NotFoundException('Product not found');
    return { product };
  }

  private async ensureDraft(published: string) {
    const draftId = draftIdOf(published);
    const existing = await this.getDocument(draftId);
    if (existing) return draftId;
    const publishedDoc = await this.getDocument(published);
    if (publishedDoc) {
      const { _rev, ...rest } = publishedDoc;
      await this.mutate([{ create: { ...rest, _id: draftId } }]);
      return draftId;
    }
    await this.mutate([
      {
        create: {
          _id: draftId,
          _type: 'product',
          name: 'Untitled product',
        },
      },
    ]);
    return draftId;
  }

  async createProduct(
    userId: number,
    slug: string,
    input: Record<string, unknown>,
  ) {
    await this.assertCatalogOrg(userId, slug);
    const catalog = await this.fetchMeta();
    const published = randomUUID();
    const fields = this.fieldsFromInput(input, catalog);
    await this.mutate([
      {
        create: {
          _id: draftIdOf(published),
          _type: 'product',
          name: (fields.name as string) || 'Untitled product',
          description: (fields.description as string) || undefined,
          category: fields.category || undefined,
          manufacturer: fields.manufacturer || undefined,
        },
      },
    ]);
    if (input.status === 'published') {
      await this.publishProduct(published);
    }
    return this.getProduct(userId, slug, published);
  }

  async updateProduct(
    userId: number,
    slug: string,
    id: string,
    input: Record<string, unknown>,
  ) {
    await this.assertCatalogOrg(userId, slug);
    if (input.action === 'duplicate') {
      return this.duplicateProduct(userId, slug, id);
    }
    if (input.action === 'archive') {
      return this.unpublishProduct(userId, slug, id);
    }
    if (input.action === 'deactivate') {
      const published = publishedIdOf(id);
      const targetId = await this.ensureDraft(published);
      await this.mutate([{ patch: { id: targetId, set: { active: false } } }]);
      await this.unpublishProduct(userId, slug, published);
      return this.getProduct(userId, slug, published);
    }
    if (input.action === 'reactivate') {
      const published = publishedIdOf(id);
      const targetId = await this.ensureDraft(published);
      await this.mutate([{ patch: { id: targetId, set: { active: true } } }]);
      return this.getProduct(userId, slug, published);
    }
    const published = publishedIdOf(id);
    const catalog = await this.fetchMeta();
    const fields = this.fieldsFromInput(input, catalog);
    const unset: string[] = [];
    if (fields.manufacturer === null) {
      unset.push('manufacturer');
      delete fields.manufacturer;
    }
    const targetId = await this.ensureDraft(published);
    if (Object.keys(fields).length || unset.length) {
      const patch: Record<string, unknown> = { id: targetId };
      if (Object.keys(fields).length) patch.set = fields;
      if (unset.length) patch.unset = unset;
      await this.mutate([{ patch }]);
    }
    if (input.status === 'published') {
      await this.publishProduct(published);
    }
    return this.getProduct(userId, slug, published);
  }

  private async publishProduct(id: string) {
    const published = publishedIdOf(id);
    const draftId = draftIdOf(published);
    const draft = await this.getDocument(draftId);
    const current = draft || (await this.getDocument(published));
    if (!current) throw new NotFoundException('Product not found');
    const { _id, _rev, ...rest } = current;
    const mutations: Record<string, unknown>[] = [
      { createOrReplace: { ...rest, _id: published } },
    ];
    if (draft) mutations.push({ delete: { id: draftId } });
    await this.mutate(mutations);
  }

  private async unpublishProduct(userId: number, slug: string, id: string) {
    const published = publishedIdOf(id);
    await this.ensureDraft(published);
    const publishedDoc = await this.getDocument(published);
    if (publishedDoc) await this.mutate([{ delete: { id: published } }]);
    return this.getProduct(userId, slug, published);
  }

  private async duplicateProduct(userId: number, slug: string, id: string) {
    const published = publishedIdOf(id);
    const source =
      (await this.getDocument(draftIdOf(published))) ||
      (await this.getDocument(published));
    if (!source) throw new NotFoundException('Product not found');
    const copyId = randomUUID();
    const { _id, _rev, name, ...rest } = source;
    await this.mutate([
      {
        create: {
          ...rest,
          _id: draftIdOf(copyId),
          name: name ? `${name} (Copy)` : 'Untitled product',
        },
      },
    ]);
    return this.getProduct(userId, slug, copyId);
  }

  async uploadImage(
    userId: number,
    slug: string,
    id: string,
    payload: { dataUrl?: string; filename?: string; file?: Express.Multer.File },
  ) {
    await this.assertCatalogOrg(userId, slug);
    const published = publishedIdOf(id);
    let buffer: Buffer;
    let contentType = 'image/jpeg';
    let filename = payload.filename || 'product.jpg';

    if (payload.file?.buffer) {
      buffer = payload.file.buffer;
      contentType = payload.file.mimetype || contentType;
      filename = payload.file.originalname || filename;
    } else {
      const match = String(payload.dataUrl || '').match(
        /^data:(.+);base64,(.+)$/,
      );
      if (!match) {
        throw new BadRequestException('A product image file is required');
      }
      contentType = match[1];
      buffer = Buffer.from(match[2], 'base64');
    }

    const asset = await this.uploadAsset(buffer, filename, contentType);
    const current = await this.getProduct(userId, slug, published);
    const targetId = await this.ensureDraft(published);
    await this.mutate([
      {
        patch: {
          id: targetId,
          set: {
            image: {
              _type: 'image',
              asset: { _type: 'reference', _ref: asset._id },
            },
          },
        },
      },
    ]);
    if (current.product?.status === 'published') {
      await this.publishProduct(published);
    }
    return this.getProduct(userId, slug, published);
  }

  private toSlug(value: string) {
    return String(value || '')
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 80);
  }

  private refsFromIds(ids: unknown) {
    return (Array.isArray(ids) ? ids : [])
      .map((id) => String(id || '').trim())
      .filter(Boolean)
      .map((id) => ({
        _type: 'reference',
        _ref: id,
        _key: id.replace(/[^a-zA-Z0-9]/g, '').slice(0, 16) || randomUUID().slice(0, 12),
      }));
  }

  private async uniqueSlug(
    type: string,
    desired: string,
    exceptId = '',
  ) {
    const base = this.toSlug(desired) || 'item';
    let slug = base;
    let n = 2;
    while (n < 50) {
      const existing = await this.query<string | null>(
        `*[_type == $type && slug.current == $slug && _id != $except][0]._id`,
        { type, slug, except: exceptId || 'none' },
      );
      if (!existing) return slug;
      slug = `${base}-${n}`;
      n += 1;
    }
    return `${base}-${randomUUID().slice(0, 6)}`;
  }

  private async bufferFromUpload(payload: {
    dataUrl?: string;
    filename?: string;
    file?: Express.Multer.File;
  }) {
    if (payload.file?.buffer) {
      return {
        buffer: payload.file.buffer,
        contentType: payload.file.mimetype || 'image/jpeg',
        filename: payload.file.originalname || payload.filename || 'image.jpg',
      };
    }
    const match = String(payload.dataUrl || '').match(/^data:(.+);base64,(.+)$/);
    if (!match) {
      throw new BadRequestException('An image file is required');
    }
    return {
      buffer: Buffer.from(match[2], 'base64'),
      contentType: match[1],
      filename: payload.filename || 'image.jpg',
    };
  }

  async listCollections(userId: number, slug: string) {
    await this.assertCatalogOrg(userId, slug);
    const collections = await this.query<Record<string, unknown>[]>(
      `*[_type == "collection"] | order(name asc){
        _id,
        name,
        _updatedAt,
        "slug": slug.current,
        "imageUrl": image.asset->url,
        "categoryIds": categories[]._ref,
        "categories": categories[]->{ _id, name, "slug": slug.current },
        "productCount": count(*[_type == "product" && references(^.categories[]._ref)])
      }`,
    );
    return { collections: collections || [] };
  }

  async createCollection(
    userId: number,
    slug: string,
    input: Record<string, unknown>,
  ) {
    await this.assertCatalogOrg(userId, slug);
    const name = String(input.name || '').trim();
    if (!name) throw new BadRequestException('Collection name is required');
    const id = randomUUID();
    const currentSlug = await this.uniqueSlug(
      'collection',
      String(input.slug || name),
    );
    await this.mutate([
      {
        create: {
          _id: id,
          _type: 'collection',
          name,
          slug: { _type: 'slug', current: currentSlug },
          categories: this.refsFromIds(input.categoryIds),
        },
      },
    ]);
    return this.getCollection(userId, slug, id);
  }

  async getCollection(userId: number, slug: string, id: string) {
    await this.assertCatalogOrg(userId, slug);
    const published = publishedIdOf(id);
    const collections = await this.query<Record<string, unknown>[]>(
      `*[_id == $id && _type == "collection"]{
        _id,
        name,
        _updatedAt,
        "slug": slug.current,
        "imageUrl": image.asset->url,
        "categoryIds": categories[]._ref,
        "categories": categories[]->{ _id, name, "slug": slug.current },
        "productCount": count(*[_type == "product" && references(^.categories[]._ref)])
      }`,
      { id: published },
    );
    const collection = collections?.[0];
    if (!collection) throw new NotFoundException('Collection not found');
    return { collection };
  }

  async updateCollection(
    userId: number,
    slug: string,
    id: string,
    input: Record<string, unknown>,
  ) {
    await this.assertCatalogOrg(userId, slug);
    const published = publishedIdOf(id);
    const existing = await this.getDocument(published);
    if (!existing || existing._type !== 'collection') {
      throw new NotFoundException('Collection not found');
    }
    const set: Record<string, unknown> = {};
    if (input.name !== undefined) set.name = String(input.name || '').trim();
    if (input.slug !== undefined) {
      set.slug = {
        _type: 'slug',
        current: await this.uniqueSlug(
          'collection',
          String(input.slug || ''),
          published,
        ),
      };
    }
    if (input.categoryIds !== undefined) {
      set.categories = this.refsFromIds(input.categoryIds);
    }
    if (Object.keys(set).length) {
      await this.mutate([{ patch: { id: published, set } }]);
    }
    return this.getCollection(userId, slug, published);
  }

  async deleteCollection(userId: number, slug: string, id: string) {
    await this.assertCatalogOrg(userId, slug);
    const published = publishedIdOf(id);
    const existing = await this.getDocument(published);
    if (!existing || existing._type !== 'collection') {
      throw new NotFoundException('Collection not found');
    }
    await this.mutate([{ delete: { id: published } }]);
    return { ok: true };
  }

  async listCategories(userId: number, slug: string) {
    await this.assertCatalogOrg(userId, slug);
    const categories = await this.query<Record<string, unknown>[]>(
      `*[_type == "category"] | order(name asc){
        _id,
        name,
        _updatedAt,
        "slug": slug.current,
        "imageUrl": image.asset->url,
        "collections": *[_type == "collection" && references(^._id)]{ _id, name },
        "productCount": count(*[_type == "product" && references(^._id)])
      }`,
    );
    return { categories: categories || [] };
  }

  async createCategory(
    userId: number,
    slug: string,
    input: Record<string, unknown>,
  ) {
    await this.assertCatalogOrg(userId, slug);
    const name = String(input.name || '').trim();
    if (!name) throw new BadRequestException('Category name is required');
    const id = randomUUID();
    const currentSlug = await this.uniqueSlug(
      'category',
      String(input.slug || name),
    );
    const mutations: Record<string, unknown>[] = [
      {
        create: {
          _id: id,
          _type: 'category',
          name,
          slug: { _type: 'slug', current: currentSlug },
        },
      },
    ];
    const collectionId = String(input.collectionId || '').trim();
    if (collectionId) {
      const collection = await this.getDocument(collectionId);
      if (!collection || collection._type !== 'collection') {
        throw new BadRequestException('Collection not found');
      }
      const current = Array.isArray(collection.categories)
        ? (collection.categories as unknown[])
        : [];
      mutations.push({
        patch: {
          id: collectionId,
          set: {
            categories: [...current, ...this.refsFromIds([id])],
          },
        },
      });
    }
    await this.mutate(mutations);
    return this.getCategory(userId, slug, id);
  }

  async getCategory(userId: number, slug: string, id: string) {
    await this.assertCatalogOrg(userId, slug);
    const published = publishedIdOf(id);
    const categories = await this.query<Record<string, unknown>[]>(
      `*[_id == $id && _type == "category"]{
        _id,
        name,
        _updatedAt,
        "slug": slug.current,
        "imageUrl": image.asset->url,
        "collections": *[_type == "collection" && references(^._id)]{ _id, name },
        "productCount": count(*[_type == "product" && references(^._id)])
      }`,
      { id: published },
    );
    const category = categories?.[0];
    if (!category) throw new NotFoundException('Category not found');
    return { category };
  }

  async updateCategory(
    userId: number,
    slug: string,
    id: string,
    input: Record<string, unknown>,
  ) {
    await this.assertCatalogOrg(userId, slug);
    const published = publishedIdOf(id);
    const existing = await this.getDocument(published);
    if (!existing || existing._type !== 'category') {
      throw new NotFoundException('Category not found');
    }
    const set: Record<string, unknown> = {};
    if (input.name !== undefined) set.name = String(input.name || '').trim();
    if (input.slug !== undefined) {
      set.slug = {
        _type: 'slug',
        current: await this.uniqueSlug(
          'category',
          String(input.slug || ''),
          published,
        ),
      };
    }
    if (Object.keys(set).length) {
      await this.mutate([{ patch: { id: published, set } }]);
    }
    return this.getCategory(userId, slug, published);
  }

  async deleteCategory(userId: number, slug: string, id: string) {
    await this.assertCatalogOrg(userId, slug);
    const published = publishedIdOf(id);
    const existing = await this.getDocument(published);
    if (!existing || existing._type !== 'category') {
      throw new NotFoundException('Category not found');
    }
    const used = await this.query<number>(
      `count(*[_type == "product" && references($id)])`,
      { id: published },
    );
    if (used) {
      throw new BadRequestException(
        'This category still has products. Move or delete those products first.',
      );
    }
    const collections = await this.query<{ _id: string }[]>(
      `*[_type == "collection" && references($id)]{ _id }`,
      { id: published },
    );
    const mutations: Record<string, unknown>[] = [
      { delete: { id: published } },
    ];
    (collections || []).forEach((collection) => {
      mutations.push({
        patch: {
          id: collection._id,
          unset: [`categories[_ref=="${published}"]`],
        },
      });
    });
    await this.mutate(mutations);
    return { ok: true };
  }

  async listManufacturers(userId: number, slug: string) {
    await this.assertCatalogOrg(userId, slug);
    const manufacturers = await this.query<Record<string, unknown>[]>(
      `*[_type == "manufacturer"] | order(name asc){
        _id,
        name,
        _updatedAt,
        "imageUrl": logo.asset->url,
        "productCount": count(*[_type == "product" && references(^._id)])
      }`,
    );
    return { manufacturers: manufacturers || [] };
  }

  async createManufacturer(
    userId: number,
    slug: string,
    input: Record<string, unknown>,
  ) {
    await this.assertCatalogOrg(userId, slug);
    const name = String(input.name || '').trim();
    if (!name) throw new BadRequestException('Manufacturer name is required');
    const id = randomUUID();
    await this.mutate([
      {
        create: {
          _id: id,
          _type: 'manufacturer',
          name,
        },
      },
    ]);
    return this.getManufacturer(userId, slug, id);
  }

  async getManufacturer(userId: number, slug: string, id: string) {
    await this.assertCatalogOrg(userId, slug);
    const published = publishedIdOf(id);
    const manufacturers = await this.query<Record<string, unknown>[]>(
      `*[_id == $id && _type == "manufacturer"]{
        _id,
        name,
        _updatedAt,
        "imageUrl": logo.asset->url,
        "productCount": count(*[_type == "product" && references(^._id)])
      }`,
      { id: published },
    );
    const manufacturer = manufacturers?.[0];
    if (!manufacturer) throw new NotFoundException('Manufacturer not found');
    return { manufacturer };
  }

  async updateManufacturer(
    userId: number,
    slug: string,
    id: string,
    input: Record<string, unknown>,
  ) {
    await this.assertCatalogOrg(userId, slug);
    const published = publishedIdOf(id);
    const existing = await this.getDocument(published);
    if (!existing || existing._type !== 'manufacturer') {
      throw new NotFoundException('Manufacturer not found');
    }
    if (input.name !== undefined) {
      await this.mutate([
        {
          patch: {
            id: published,
            set: { name: String(input.name || '').trim() },
          },
        },
      ]);
    }
    return this.getManufacturer(userId, slug, published);
  }

  async deleteManufacturer(userId: number, slug: string, id: string) {
    await this.assertCatalogOrg(userId, slug);
    const published = publishedIdOf(id);
    const existing = await this.getDocument(published);
    if (!existing || existing._type !== 'manufacturer') {
      throw new NotFoundException('Manufacturer not found');
    }
    const used = await this.query<number>(
      `count(*[_type == "product" && references($id)])`,
      { id: published },
    );
    if (used) {
      throw new BadRequestException(
        'This manufacturer is still used by products. Change those products first.',
      );
    }
    await this.mutate([{ delete: { id: published } }]);
    return { ok: true };
  }

  async uploadTaxonomyImage(
    userId: number,
    slug: string,
    kind: 'collection' | 'category' | 'manufacturer',
    id: string,
    payload: { dataUrl?: string; filename?: string; file?: Express.Multer.File },
  ) {
    await this.assertCatalogOrg(userId, slug);
    const published = publishedIdOf(id);
    const existing = await this.getDocument(published);
    if (!existing || existing._type !== kind) {
      throw new NotFoundException('Document not found');
    }
    const { buffer, contentType, filename } = await this.bufferFromUpload(
      payload,
    );
    const asset = await this.uploadAsset(buffer, filename, contentType);
    const field = kind === 'manufacturer' ? 'logo' : 'image';
    await this.mutate([
      {
        patch: {
          id: published,
          set: {
            [field]: {
              _type: 'image',
              asset: { _type: 'reference', _ref: asset._id },
            },
          },
        },
      },
    ]);
    if (kind === 'collection') return this.getCollection(userId, slug, published);
    if (kind === 'category') return this.getCategory(userId, slug, published);
    return this.getManufacturer(userId, slug, published);
  }
}
