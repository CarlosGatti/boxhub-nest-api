import { Args, Int, Mutation, Query, Resolver } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { User } from '@generated/user/user.model';
import { JwtAuthGuard } from '../../core/auth/guards/jwt-auth.guard';
import {
  AppPermissionGuard,
  RequireApp,
} from '../../core/auth/guards/app-permission.guard';
import { CurrentUser } from '../../domains/user/current-user.decorator';
import { DefinedOrganizationService } from './defined-organization.service';
import {
  AddDefinedOrganizationMemberInput,
  CreateDefinedOrganizationInput,
  DefinedOrganizationType,
} from './dto/defined-organization.types';

@Resolver()
@UseGuards(JwtAuthGuard, AppPermissionGuard)
export class DefinedOrganizationResolver {
  constructor(
    private readonly organizationService: DefinedOrganizationService,
  ) {}

  @RequireApp('DEFINED')
  @Query(() => [DefinedOrganizationType], { name: 'myDefinedOrganizations' })
  myDefinedOrganizations(@CurrentUser() user: User) {
    return this.organizationService.listForUser(user.id);
  }

  @RequireApp('DEFINED')
  @Query(() => DefinedOrganizationType, { name: 'definedOrganization' })
  definedOrganization(
    @CurrentUser() user: User,
    @Args('organizationId', { type: () => Int }) organizationId: number,
  ) {
    return this.organizationService.getForUser(user.id, organizationId);
  }

  @RequireApp('DEFINED')
  @Mutation(() => DefinedOrganizationType, { name: 'createDefinedOrganization' })
  createDefinedOrganization(
    @CurrentUser() user: User,
    @Args('input') input: CreateDefinedOrganizationInput,
  ) {
    return this.organizationService.createOrganization(user.id, input);
  }

  @RequireApp('DEFINED')
  @Mutation(() => Boolean, { name: 'addDefinedOrganizationMember' })
  async addDefinedOrganizationMember(
    @CurrentUser() user: User,
    @Args('input') input: AddDefinedOrganizationMemberInput,
  ) {
    await this.organizationService.addMember(user.id, input);
    return true;
  }
}
