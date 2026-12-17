import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { JsonNullableFilter } from '../prisma/json-nullable-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { CspScheduleRevisionNullableRelationFilter } from '../csp-schedule-revision/csp-schedule-revision-nullable-relation-filter.input';

@InputType()
export class CspScheduleIdempotencyWhereInput {

    @Field(() => [CspScheduleIdempotencyWhereInput], {nullable:true})
    AND?: Array<CspScheduleIdempotencyWhereInput>;

    @Field(() => [CspScheduleIdempotencyWhereInput], {nullable:true})
    OR?: Array<CspScheduleIdempotencyWhereInput>;

    @Field(() => [CspScheduleIdempotencyWhereInput], {nullable:true})
    NOT?: Array<CspScheduleIdempotencyWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    unitId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    key?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    revisionId?: StringNullableFilter;

    @Field(() => StringFilter, {nullable:true})
    operation?: StringFilter;

    @Field(() => JsonNullableFilter, {nullable:true})
    result?: JsonNullableFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    createdAt?: DateTimeFilter;

    @Field(() => CspScheduleRevisionNullableRelationFilter, {nullable:true})
    revision?: CspScheduleRevisionNullableRelationFilter;
}
