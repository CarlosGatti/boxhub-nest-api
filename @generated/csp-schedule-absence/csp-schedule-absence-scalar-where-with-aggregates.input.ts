import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { EnumCspAbsenceTypeWithAggregatesFilter } from '../prisma/enum-csp-absence-type-with-aggregates-filter.input';
import { StringNullableWithAggregatesFilter } from '../prisma/string-nullable-with-aggregates-filter.input';

@InputType()
export class CspScheduleAbsenceScalarWhereWithAggregatesInput {

    @Field(() => [CspScheduleAbsenceScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspScheduleAbsenceScalarWhereWithAggregatesInput>;

    @Field(() => [CspScheduleAbsenceScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspScheduleAbsenceScalarWhereWithAggregatesInput>;

    @Field(() => [CspScheduleAbsenceScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspScheduleAbsenceScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    revisionId?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    assignmentId?: StringWithAggregatesFilter;

    @Field(() => EnumCspAbsenceTypeWithAggregatesFilter, {nullable:true})
    absenceType?: EnumCspAbsenceTypeWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    note?: StringNullableWithAggregatesFilter;
}
