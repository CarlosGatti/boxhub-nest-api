import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { IntFilter } from '../prisma/int-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { IntNullableFilter } from '../prisma/int-nullable-filter.input';

@InputType()
export class DefinedInstagramIntegrationScalarWhereInput {

    @Field(() => [DefinedInstagramIntegrationScalarWhereInput], {nullable:true})
    AND?: Array<DefinedInstagramIntegrationScalarWhereInput>;

    @Field(() => [DefinedInstagramIntegrationScalarWhereInput], {nullable:true})
    OR?: Array<DefinedInstagramIntegrationScalarWhereInput>;

    @Field(() => [DefinedInstagramIntegrationScalarWhereInput], {nullable:true})
    NOT?: Array<DefinedInstagramIntegrationScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => IntFilter, {nullable:true})
    organizationId?: IntFilter;

    @Field(() => StringFilter, {nullable:true})
    instagramUserId?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    username?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    profileUrl?: StringNullableFilter;

    @Field(() => StringFilter, {nullable:true})
    accessTokenEncrypted?: StringFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    tokenExpiresAt?: DateTimeNullableFilter;

    @Field(() => BoolFilter, {nullable:true})
    enabled?: BoolFilter;

    @Field(() => BoolFilter, {nullable:true})
    homepageEnabled?: BoolFilter;

    @Field(() => IntFilter, {nullable:true})
    homepageLimit?: IntFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    lastSyncAt?: DateTimeNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    connectedAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    updatedAt?: DateTimeFilter;

    @Field(() => IntNullableFilter, {nullable:true})
    connectedByUserId?: IntNullableFilter;
}
