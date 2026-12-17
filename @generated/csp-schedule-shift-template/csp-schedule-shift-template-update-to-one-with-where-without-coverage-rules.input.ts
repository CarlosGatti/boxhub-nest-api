import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleShiftTemplateWhereInput } from './csp-schedule-shift-template-where.input';
import { Type } from 'class-transformer';
import { CspScheduleShiftTemplateUpdateWithoutCoverageRulesInput } from './csp-schedule-shift-template-update-without-coverage-rules.input';

@InputType()
export class CspScheduleShiftTemplateUpdateToOneWithWhereWithoutCoverageRulesInput {

    @Field(() => CspScheduleShiftTemplateWhereInput, {nullable:true})
    @Type(() => CspScheduleShiftTemplateWhereInput)
    where?: CspScheduleShiftTemplateWhereInput;

    @Field(() => CspScheduleShiftTemplateUpdateWithoutCoverageRulesInput, {nullable:false})
    @Type(() => CspScheduleShiftTemplateUpdateWithoutCoverageRulesInput)
    data!: CspScheduleShiftTemplateUpdateWithoutCoverageRulesInput;
}
