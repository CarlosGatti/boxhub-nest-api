import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleShiftTemplateWhereInput } from './csp-schedule-shift-template-where.input';

@InputType()
export class CspScheduleShiftTemplateRelationFilter {

    @Field(() => CspScheduleShiftTemplateWhereInput, {nullable:true})
    is?: CspScheduleShiftTemplateWhereInput;

    @Field(() => CspScheduleShiftTemplateWhereInput, {nullable:true})
    isNot?: CspScheduleShiftTemplateWhereInput;
}
