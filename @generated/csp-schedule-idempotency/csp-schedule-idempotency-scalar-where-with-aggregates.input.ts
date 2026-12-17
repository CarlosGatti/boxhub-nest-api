import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { StringNullableWithAggregatesFilter } from '../prisma/string-nullable-with-aggregates-filter.input';
import { JsonNullableWithAggregatesFilter } from '../prisma/json-nullable-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';

@InputType()
export class CspScheduleIdempotencyScalarWhereWithAggregatesInput {

    @Field(() => [CspScheduleIdempotencyScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspScheduleIdempotencyScalarWhereWithAggregatesInput>;

    @Field(() => [CspScheduleIdempotencyScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspScheduleIdempotencyScalarWhereWithAggregatesInput>;

    @Field(() => [CspScheduleIdempotencyScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspScheduleIdempotencyScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    unitId?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    key?: StringWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    revisionId?: StringNullableWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    operation?: StringWithAggregatesFilter;

    @Field(() => JsonNullableWithAggregatesFilter, {nullable:true})
    result?: JsonNullableWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    createdAt?: DateTimeWithAggregatesFilter;
}
