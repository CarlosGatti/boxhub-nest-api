import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { IntWithAggregatesFilter } from '../prisma/int-with-aggregates-filter.input';
import { EnumCspScheduleRevisionStatusWithAggregatesFilter } from '../prisma/enum-csp-schedule-revision-status-with-aggregates-filter.input';
import { DateTimeNullableWithAggregatesFilter } from '../prisma/date-time-nullable-with-aggregates-filter.input';
import { StringNullableWithAggregatesFilter } from '../prisma/string-nullable-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';

@InputType()
export class CspScheduleRevisionScalarWhereWithAggregatesInput {

    @Field(() => [CspScheduleRevisionScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspScheduleRevisionScalarWhereWithAggregatesInput>;

    @Field(() => [CspScheduleRevisionScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspScheduleRevisionScalarWhereWithAggregatesInput>;

    @Field(() => [CspScheduleRevisionScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspScheduleRevisionScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    scheduleMonthId?: StringWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    version?: IntWithAggregatesFilter;

    @Field(() => EnumCspScheduleRevisionStatusWithAggregatesFilter, {nullable:true})
    status?: EnumCspScheduleRevisionStatusWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    lockVersion?: IntWithAggregatesFilter;

    @Field(() => IntWithAggregatesFilter, {nullable:true})
    createdByUserId?: IntWithAggregatesFilter;

    @Field(() => DateTimeNullableWithAggregatesFilter, {nullable:true})
    publishedAt?: DateTimeNullableWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    publishReason?: StringNullableWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    parentRevisionId?: StringNullableWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    correctionNote?: StringNullableWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    createdAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    updatedAt?: DateTimeWithAggregatesFilter;
}
