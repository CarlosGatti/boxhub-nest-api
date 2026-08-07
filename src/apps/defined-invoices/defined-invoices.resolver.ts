import { UseGuards } from '@nestjs/common';
import { Args, Context, Int, Mutation, Query, Resolver } from '@nestjs/graphql';
import { DefinedInvoice } from '@generated/defined-invoice/defined-invoice.model';
import { DefinedInvoiceStatus } from '@generated/prisma/defined-invoice-status.enum';
import { User } from '@generated/user/user.model';
import { JwtAuthGuard } from '../../core/auth/guards/jwt-auth.guard';
import {
  AppPermissionGuard,
  RequireApp,
} from '../../core/auth/guards/app-permission.guard';
import { CurrentUser } from '../../domains/user/current-user.decorator';
import {
  DefinedGqlContext,
  resolveDefinedOrganizationId,
} from '../defined-organization/defined-org-context';
import { DefinedOrganizationService } from '../defined-organization/defined-organization.service';
import { CreateDefinedInvoiceInput } from './dto/create-defined-invoice.input';
import { SendDefinedInvoiceEmailInput } from './dto/send-defined-invoice-email.input';
import { UpdateDefinedInvoiceInput } from './dto/update-defined-invoice.input';
import { DefinedInvoicesService } from './defined-invoices.service';

@Resolver(() => DefinedInvoice)
@UseGuards(JwtAuthGuard, AppPermissionGuard)
export class DefinedInvoicesResolver {
  constructor(
    private readonly definedInvoicesService: DefinedInvoicesService,
    private readonly organizationService: DefinedOrganizationService,
  ) {}

  @RequireApp('DEFINED')
  @Query(() => [DefinedInvoice], { name: 'definedInvoices' })
  async definedInvoices(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('projectId', { type: () => Int, nullable: true }) projectId?: number,
    @Args('clientId', { type: () => Int, nullable: true }) clientId?: number,
    @Args('status', { type: () => DefinedInvoiceStatus, nullable: true })
    status?: DefinedInvoiceStatus,
  ) {
    const organizationId = await resolveDefinedOrganizationId(
      this.organizationService,
      user,
      organizationIdArg,
      context,
    );
    return this.definedInvoicesService.listInvoices(
      organizationId,
      projectId,
      clientId,
      status,
    );
  }

  @RequireApp('DEFINED')
  @Query(() => DefinedInvoice, { name: 'definedInvoice' })
  async definedInvoice(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('id', { type: () => Int }) id: number,
  ) {
    const organizationId = await resolveDefinedOrganizationId(
      this.organizationService,
      user,
      organizationIdArg,
      context,
    );
    return this.definedInvoicesService.getInvoice(organizationId, id);
  }

  @RequireApp('DEFINED')
  @Query(() => [DefinedInvoice], { name: 'definedProjectInvoices' })
  async definedProjectInvoices(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('projectId', { type: () => Int }) projectId: number,
  ) {
    const organizationId = await resolveDefinedOrganizationId(
      this.organizationService,
      user,
      organizationIdArg,
      context,
    );
    return this.definedInvoicesService.getProjectInvoices(
      organizationId,
      projectId,
    );
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedInvoice, { name: 'createDefinedInvoice' })
  async createDefinedInvoice(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('input') input: CreateDefinedInvoiceInput,
  ) {
    const organizationId = await resolveDefinedOrganizationId(
      this.organizationService,
      user,
      organizationIdArg,
      context,
    );
    return this.definedInvoicesService.createInvoice(
      organizationId,
      input,
      user.id,
    );
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedInvoice, { name: 'updateDefinedInvoice' })
  async updateDefinedInvoice(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('id', { type: () => Int }) id: number,
    @Args('input') input: UpdateDefinedInvoiceInput,
  ) {
    const organizationId = await resolveDefinedOrganizationId(
      this.organizationService,
      user,
      organizationIdArg,
      context,
    );
    return this.definedInvoicesService.updateInvoice(
      organizationId,
      id,
      input,
    );
  }

  @RequireApp('DEFINED')
  @Mutation(() => Boolean, { name: 'deleteDefinedInvoice' })
  async deleteDefinedInvoice(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('id', { type: () => Int }) id: number,
  ) {
    const organizationId = await resolveDefinedOrganizationId(
      this.organizationService,
      user,
      organizationIdArg,
      context,
    );
    return this.definedInvoicesService.deleteInvoice(organizationId, id);
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedInvoice, { name: 'sendDefinedInvoice' })
  async sendDefinedInvoice(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('id', { type: () => Int }) id: number,
  ) {
    const organizationId = await resolveDefinedOrganizationId(
      this.organizationService,
      user,
      organizationIdArg,
      context,
    );
    return this.definedInvoicesService.sendInvoice(organizationId, id);
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedInvoice, { name: 'markDefinedInvoicePaid' })
  async markDefinedInvoicePaid(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('id', { type: () => Int }) id: number,
  ) {
    const organizationId = await resolveDefinedOrganizationId(
      this.organizationService,
      user,
      organizationIdArg,
      context,
    );
    return this.definedInvoicesService.markInvoicePaid(organizationId, id);
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedInvoice, { name: 'cancelDefinedInvoice' })
  async cancelDefinedInvoice(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('id', { type: () => Int }) id: number,
  ) {
    const organizationId = await resolveDefinedOrganizationId(
      this.organizationService,
      user,
      organizationIdArg,
      context,
    );
    return this.definedInvoicesService.cancelInvoice(organizationId, id);
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedInvoice, { name: 'sendDefinedInvoiceEmail' })
  async sendDefinedInvoiceEmail(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int, nullable: true })
    organizationIdArg: number | undefined,
    @Context() context: DefinedGqlContext,
    @Args('id', { type: () => Int }) id: number,
    @Args('input', { nullable: true }) input?: SendDefinedInvoiceEmailInput,
  ) {
    const organizationId = await resolveDefinedOrganizationId(
      this.organizationService,
      user,
      organizationIdArg,
      context,
    );
    const locale = this.extractLocaleFromContext(context);
    return this.definedInvoicesService.sendInvoiceEmail(
      organizationId,
      id,
      input,
      user.id,
      locale,
    );
  }

  private extractLocaleFromContext(context?: DefinedGqlContext): string {
    const req = context?.req as
      | (DefinedGqlContext['req'] & { locale?: string; lang?: string })
      | undefined;
    const directLocale =
      (context as any)?.locale ||
      (context as any)?.lang ||
      (context as any)?.language ||
      req?.locale ||
      req?.lang;

    if (typeof directLocale === 'string' && directLocale.trim()) {
      return directLocale.trim().split('-')[0].toLowerCase();
    }

    const acceptLanguage = context?.req?.headers?.['accept-language'];
    if (typeof acceptLanguage === 'string' && acceptLanguage.trim()) {
      const first = acceptLanguage.split(',')[0]?.trim();
      if (first) {
        return first.split('-')[0].toLowerCase();
      }
    }

    return 'en';
  }
}
