import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { DateTimeNullableFilter } from '../prisma/date-time-nullable-filter.input';

@InputType()
export class CspDisplaySessionScalarWhereInput {

    @Field(() => [CspDisplaySessionScalarWhereInput], {nullable:true})
    AND?: Array<CspDisplaySessionScalarWhereInput>;

    @Field(() => [CspDisplaySessionScalarWhereInput], {nullable:true})
    OR?: Array<CspDisplaySessionScalarWhereInput>;

    @Field(() => [CspDisplaySessionScalarWhereInput], {nullable:true})
    NOT?: Array<CspDisplaySessionScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    profileId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    tokenHash?: StringFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    expiresAt?: DateTimeFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    revokedAt?: DateTimeNullableFilter;

    @Field(() => DateTimeNullableFilter, {nullable:true})
    lastSyncAt?: DateTimeNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;
}
