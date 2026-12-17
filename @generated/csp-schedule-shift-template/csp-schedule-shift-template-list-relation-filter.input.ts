import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleShiftTemplateWhereInput } from './csp-schedule-shift-template-where.input';

@InputType()
export class CspScheduleShiftTemplateListRelationFilter {

    @Field(() => CspScheduleShiftTemplateWhereInput, {nullable:true})
    every?: CspScheduleShiftTemplateWhereInput;

    @Field(() => CspScheduleShiftTemplateWhereInput, {nullable:true})
    some?: CspScheduleShiftTemplateWhereInput;

    @Field(() => CspScheduleShiftTemplateWhereInput, {nullable:true})
    none?: CspScheduleShiftTemplateWhereInput;
}
