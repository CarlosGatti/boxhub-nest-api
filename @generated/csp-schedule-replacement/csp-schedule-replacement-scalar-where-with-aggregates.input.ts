import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringWithAggregatesFilter } from '../prisma/string-with-aggregates-filter.input';
import { StringNullableWithAggregatesFilter } from '../prisma/string-nullable-with-aggregates-filter.input';

@InputType()
export class CspScheduleReplacementScalarWhereWithAggregatesInput {

    @Field(() => [CspScheduleReplacementScalarWhereWithAggregatesInput], {nullable:true})
    AND?: Array<CspScheduleReplacementScalarWhereWithAggregatesInput>;

    @Field(() => [CspScheduleReplacementScalarWhereWithAggregatesInput], {nullable:true})
    OR?: Array<CspScheduleReplacementScalarWhereWithAggregatesInput>;

    @Field(() => [CspScheduleReplacementScalarWhereWithAggregatesInput], {nullable:true})
    NOT?: Array<CspScheduleReplacementScalarWhereWithAggregatesInput>;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    id?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    revisionId?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    absenceId?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    originalAssignmentId?: StringWithAggregatesFilter;

    @Field(() => StringWithAggregatesFilter, {nullable:true})
    coverEmployeeId?: StringWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    coverAssignmentId?: StringNullableWithAggregatesFilter;

    @Field(() => StringNullableWithAggregatesFilter, {nullable:true})
    note?: StringNullableWithAggregatesFilter;
}
