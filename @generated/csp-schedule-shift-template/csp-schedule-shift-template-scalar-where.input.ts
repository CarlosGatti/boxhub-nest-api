import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { StringFilter } from '../prisma/string-filter.input';
import { BoolFilter } from '../prisma/bool-filter.input';
import { IntFilter } from '../prisma/int-filter.input';

@InputType()
export class CspScheduleShiftTemplateScalarWhereInput {

    @Field(() => [CspScheduleShiftTemplateScalarWhereInput], {nullable:true})
    AND?: Array<CspScheduleShiftTemplateScalarWhereInput>;

    @Field(() => [CspScheduleShiftTemplateScalarWhereInput], {nullable:true})
    OR?: Array<CspScheduleShiftTemplateScalarWhereInput>;

    @Field(() => [CspScheduleShiftTemplateScalarWhereInput], {nullable:true})
    NOT?: Array<CspScheduleShiftTemplateScalarWhereInput>;

    @Field(() => StringFilter, {nullable:true})
    id?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    unitId?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    code?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    label?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    startTimeLocal?: StringFilter;

    @Field(() => StringFilter, {nullable:true})
    endTimeLocal?: StringFilter;

    @Field(() => BoolFilter, {nullable:true})
    crossesMidnight?: BoolFilter;

    @Field(() => IntFilter, {nullable:true})
    sortOrder?: IntFilter;
}
