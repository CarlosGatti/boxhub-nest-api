import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';

@InputType()
export class CspScheduleReplacementScalarWhereInput {

    @Field(() => [CspScheduleReplacementScalarWhereInput], {nullable:true})
    AND?: Array<CspScheduleReplacementScalarWhereInput>;

    @Field(() => [CspScheduleReplacementScalarWhereInput], {nullable:true})
    OR?: Array<CspScheduleReplacementScalarWhereInput>;

    @Field(() => [CspScheduleReplacementScalarWhereInput], {nullable:true})
    NOT?: Array<CspScheduleReplacementScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    revisionId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    absenceId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    originalAssignmentId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    coverEmployeeId?: StringFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    coverAssignmentId?: StringNullableFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    note?: StringNullableFilter;
}
