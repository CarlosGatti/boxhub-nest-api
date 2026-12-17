import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleShiftTemplateCreateWithoutCoverageRulesInput } from './csp-schedule-shift-template-create-without-coverage-rules.input';
import { Type } from 'class-transformer';
import { CspScheduleShiftTemplateCreateOrConnectWithoutCoverageRulesInput } from './csp-schedule-shift-template-create-or-connect-without-coverage-rules.input';
import { Prisma } from '@prisma/client';
import { CspScheduleShiftTemplateWhereUniqueInput } from './csp-schedule-shift-template-where-unique.input';

@InputType()
export class CspScheduleShiftTemplateCreateNestedOneWithoutCoverageRulesInput {

    @Field(() => CspScheduleShiftTemplateCreateWithoutCoverageRulesInput, {nullable:true})
    @Type(() => CspScheduleShiftTemplateCreateWithoutCoverageRulesInput)
    create?: CspScheduleShiftTemplateCreateWithoutCoverageRulesInput;

    @Field(() => CspScheduleShiftTemplateCreateOrConnectWithoutCoverageRulesInput, {nullable:true})
    @Type(() => CspScheduleShiftTemplateCreateOrConnectWithoutCoverageRulesInput)
    connectOrCreate?: CspScheduleShiftTemplateCreateOrConnectWithoutCoverageRulesInput;

    @Field(() => CspScheduleShiftTemplateWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleShiftTemplateWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleShiftTemplateWhereUniqueInput, 'id' | 'unitId_code'>;
}
