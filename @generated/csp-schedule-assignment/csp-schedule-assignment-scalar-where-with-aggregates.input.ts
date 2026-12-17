import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { DateTimeWithAggregatesFilter } from '../prisma/date-time-with-aggregates-filter.input';
import { StringNullableWithAggregatesFilter } from '../prisma/string-nullable-with-aggregates-filter.input';
import { EnumCspAssignmentTypeWithAggregatesFilter } from '../prisma/enum-csp-assignment-type-with-aggregates-filter.input';

@InputType()
export class CspScheduleAssignmentScalarWhereWithAggregatesInput {

    @Field(() => [CspScheduleAssignmentScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspScheduleAssignmentScalarWhereWithAggregatesInput>;

    @Field(() => [CspScheduleAssignmentScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspScheduleAssignmentScalarWhereWithAggregatesInput>;

    @Field(() => [CspScheduleAssignmentScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspScheduleAssignmentScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    revisionId?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    employeeId?: StringWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    operationalDate?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    startsAt?: DateTimeWithAggregatesFilter;

    @Field(() => DateTimeWithAggregatesFilter, {nullable:true})
    endsAt?: DateTimeWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    postId?: StringNullableWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    shiftTemplateId?: StringWithAggregatesFilter;

    @Field(() => EnumCspAssignmentTypeWithAggregatesFilter, {nullable:true})
    assignmentType?: EnumCspAssignmentTypeWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    scheduleCode?: StringNullableWithAggregatesFilter;
}
