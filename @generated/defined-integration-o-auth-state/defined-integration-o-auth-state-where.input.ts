import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { EnumIntegrationOAuthProviderFilter } from '../prisma/enum-integration-o-auth-provider-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { DefinedOrganizationRelationFilter } from '../defined-organization/defined-organization-relation-filter.input';
import { UserRelationFilter } from '../user/user-relation-filter.input';
import { Type } from 'class-transformer';

@InputType()
export class DefinedIntegrationOAuthStateWhereInput {

    @Field(() => [DefinedIntegrationOAuthStateWhereInput], {nullable:true})
    AND?: Array<DefinedIntegrationOAuthStateWhereInput>;

    @Field(() => [DefinedIntegrationOAuthStateWhereInput], {nullable:true})
    OR?: Array<DefinedIntegrationOAuthStateWhereInput>;

    @Field(() => [DefinedIntegrationOAuthStateWhereInput], {nullable:true})
    NOT?: Array<DefinedIntegrationOAuthStateWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    token?: StringFilter;

    @Field(() => EnumIntegrationOAuthProviderFilter, {nullable:true})
    provider?: EnumIntegrationOAuthProviderFilter;

    @Field(() => IntFilter, {nullable:true})
    organizationId?: IntFilter;

    @Field(() => IntFilter, {nullable:true})
    userId?: IntFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    expiresAt?: DateTimeFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    consumedAt?: DateTimeNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => DefinedOrganizationRelationFilter, {nullable:true})
    organization?: DefinedOrganizationRelationFilter;

    @Field(() => UserRelationFilter, {nullable:true})
    @Type(() => UserRelationFilter)
    user?: UserRelationFilter;
}
