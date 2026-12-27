import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';
import { DateTimeNullableWithAggregatesFilter } from '../prisma/date-time-nullable-with-aggregates-filter.input';

@InputType()
export class CspDisplaySessionScalarWhereWithAggregatesInput {

    @Field(() => [CspDisplaySessionScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspDisplaySessionScalarWhereWithAggregatesInput>;

    @Field(() => [CspDisplaySessionScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspDisplaySessionScalarWhereWithAggregatesInput>;

    @Field(() => [CspDisplaySessionScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspDisplaySessionScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    profileId?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    tokenHash?: StringWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    expiresAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeNullableWithAggregatesFilter, {nullable:true})
    revokedAt?: DateTimeNullableWithAggregatesFilter;

    @Field(() => DateTimeNullableWithAggregatesFilter, {nullable:true})
    lastSyncAt?: DateTimeNullableWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    createdAt?: DateTimeWithAggregatesFilter;
}
