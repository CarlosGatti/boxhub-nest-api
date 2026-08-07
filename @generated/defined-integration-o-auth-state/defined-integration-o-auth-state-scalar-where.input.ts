import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { EnumIntegrationOAuthProviderFilter } from '../prisma/enum-integration-o-auth-provider-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';

@InputType()
export class DefinedIntegrationOAuthStateScalarWhereInput {

    @Field(() => [DefinedIntegrationOAuthStateScalarWhereInput], {nullable:true})
    AND?: Array<DefinedIntegrationOAuthStateScalarWhereInput>;

    @Field(() => [DefinedIntegrationOAuthStateScalarWhereInput], {nullable:true})
    OR?: Array<DefinedIntegrationOAuthStateScalarWhereInput>;

    @Field(() => [DefinedIntegrationOAuthStateScalarWhereInput], {nullable:true})
    NOT?: Array<DefinedIntegrationOAuthStateScalarWhereInput>;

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
}
