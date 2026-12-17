import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleShiftTemplateUpdateWithoutCoverageRulesInput } from './csp-schedule-shift-template-update-without-coverage-rules.input';
import { Type } from 'class-transformer';
import { CspScheduleShiftTemplateCreateWithoutCoverageRulesInput } from './csp-schedule-shift-template-create-without-coverage-rules.input';
import { CspScheduleShiftTemplateWhereInput } from './csp-schedule-shift-template-where.input';

@InputType()
export class CspScheduleShiftTemplateUpsertWithoutCoverageRulesInput {

    @Field(() => CspScheduleShiftTemplateUpdateWithoutCoverageRulesInput, {nullable:false})
    @Type(() => CspScheduleShiftTemplateUpdateWithoutCoverageRulesInput)
    update!: CspScheduleShiftTemplateUpdateWithoutCoverageRulesInput;

    @Field(() => CspScheduleShiftTemplateCreateWithoutCoverageRulesInput, {nullable:false})
    @Type(() => CspScheduleShiftTemplateCreateWithoutCoverageRulesInput)
    create!: CspScheduleShiftTemplateCreateWithoutCoverageRulesInput;

    @Field(() => CspScheduleShiftTemplateWhereInput, {nullable:true})
    @Type(() => CspScheduleShiftTemplateWhereInput)
    where?: CspScheduleShiftTemplateWhereInput;
}
