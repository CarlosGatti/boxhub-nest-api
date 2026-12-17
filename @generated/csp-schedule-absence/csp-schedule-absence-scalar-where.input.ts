import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { EnumCspAbsenceTypeFilter } from '../prisma/enum-csp-absence-type-filter.input';
import { StringNullableFilter } from '../prisma/string-nullable-filter.input';

@InputType()
export class CspScheduleAbsenceScalarWhereInput {

    @Field(() => [CspScheduleAbsenceScalarWhereInput], {nullable:true})
    AND?: Array<CspScheduleAbsenceScalarWhereInput>;

    @Field(() => [CspScheduleAbsenceScalarWhereInput], {nullable:true})
    OR?: Array<CspScheduleAbsenceScalarWhereInput>;

    @Field(() => [CspScheduleAbsenceScalarWhereInput], {nullable:true})
    NOT?: Array<CspScheduleAbsenceScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    revisionId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    assignmentId?: StringFilter;

    @Field(() => EnumCspAbsenceTypeFilter, {nullable:true})
    absenceType?: EnumCspAbsenceTypeFilter;

    @Field(() => StringNullableFilter, {nullable:true})
    note?: StringNullableFilter;
}
