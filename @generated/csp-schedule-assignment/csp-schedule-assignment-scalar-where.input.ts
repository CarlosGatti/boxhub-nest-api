import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { DateTimeFilter } from '../prisma/date-time-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';
import { EnumCspAssignmentTypeFilter } from '../prisma/enum-csp-assignment-type-filter.input';

@InputType()
export class CspScheduleAssignmentScalarWhereInput {

    @Field(() => [CspScheduleAssignmentScalarWhereInput], {nullable:true})
    AND?: Array<CspScheduleAssignmentScalarWhereInput>;

    @Field(() => [CspScheduleAssignmentScalarWhereInput], {nullable:true})
    OR?: Array<CspScheduleAssignmentScalarWhereInput>;

    @Field(() => [CspScheduleAssignmentScalarWhereInput], {nullable:true})
    NOT?: Array<CspScheduleAssignmentScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    revisionId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    employeeId?: StringFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    operationalDate?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    startsAt?: DateTimeFilter;

    @Field(() => DateTimeFilter, {nullable:true})
    endsAt?: DateTimeFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    postId?: StringNullableFilter;

    @Field(() => StringFilter, {nullable:true})
    shiftTemplateId?: StringFilter;

    @Field(() => EnumCspAssignmentTypeFilter, {nullable:true})
    assignmentType?: EnumCspAssignmentTypeFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    scheduleCode?: StringNullableFilter;
}
