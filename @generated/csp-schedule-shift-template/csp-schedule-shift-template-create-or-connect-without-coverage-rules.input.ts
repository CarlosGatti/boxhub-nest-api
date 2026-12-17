import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleShiftTemplateWhereUniqueInput } from './csp-schedule-shift-template-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleShiftTemplateCreateWithoutCoverageRulesInput } from './csp-schedule-shift-template-create-without-coverage-rules.input';

@InputType()
export class CspScheduleShiftTemplateCreateOrConnectWithoutCoverageRulesInput {

    @Field(() => CspScheduleShiftTemplateWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleShiftTemplateWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleShiftTemplateWhereUniqueInput, 'id' | 'unitId_code'>;

    @Field(() => CspScheduleShiftTemplateCreateWithoutCoverageRulesInput, {nullable:false})
    @Type(() => CspScheduleShiftTemplateCreateWithoutCoverageRulesInput)
    create!: CspScheduleShiftTemplateCreateWithoutCoverageRulesInput;
}
