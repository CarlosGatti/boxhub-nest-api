import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleShiftTemplateCreateWithoutCoverageRulesInput } from './csp-schedule-shift-template-create-without-coverage-rules.input';
import { Type } from 'class-transformer';
import { CspScheduleShiftTemplateCreateOrConnectWithoutCoverageRulesInput } from './csp-schedule-shift-template-create-or-connect-without-coverage-rules.input';
import { CspScheduleShiftTemplateUpsertWithoutCoverageRulesInput } from './csp-schedule-shift-template-upsert-without-coverage-rules.input';
import { Prisma } from '@prisma/client';
import { CspScheduleShiftTemplateWhereUniqueInput } from './csp-schedule-shift-template-where-unique.input';
import { CspScheduleShiftTemplateUpdateToOneWithWhereWithoutCoverageRulesInput } from './csp-schedule-shift-template-update-to-one-with-where-without-coverage-rules.input';

@InputType()
export class CspScheduleShiftTemplateUpdateOneRequiredWithoutCoverageRulesNestedInput {

    @Field(() => CspScheduleShiftTemplateCreateWithoutCoverageRulesInput, {nullable:true})
    @Type(() => CspScheduleShiftTemplateCreateWithoutCoverageRulesInput)
    create?: CspScheduleShiftTemplateCreateWithoutCoverageRulesInput;

    @Field(() => CspScheduleShiftTemplateCreateOrConnectWithoutCoverageRulesInput, {nullable:true})
    @Type(() => CspScheduleShiftTemplateCreateOrConnectWithoutCoverageRulesInput)
    connectOrCreate?: CspScheduleShiftTemplateCreateOrConnectWithoutCoverageRulesInput;

    @Field(() => CspScheduleShiftTemplateUpsertWithoutCoverageRulesInput, {nullable:true})
    @Type(() => CspScheduleShiftTemplateUpsertWithoutCoverageRulesInput)
    upsert?: CspScheduleShiftTemplateUpsertWithoutCoverageRulesInput;

    @Field(() => CspScheduleShiftTemplateWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleShiftTemplateWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleShiftTemplateWhereUniqueInput, 'id' | 'unitId_code'>;

    @Field(() => CspScheduleShiftTemplateUpdateToOneWithWhereWithoutCoverageRulesInput, {nullable:true})
    @Type(() => CspScheduleShiftTemplateUpdateToOneWithWhereWithoutCoverageRulesInput)
    update?: CspScheduleShiftTemplateUpdateToOneWithWhereWithoutCoverageRulesInput;
}
