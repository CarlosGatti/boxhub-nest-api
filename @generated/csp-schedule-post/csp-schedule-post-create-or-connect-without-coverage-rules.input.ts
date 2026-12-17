import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspSchedulePostWhereUniqueInput } from './csp-schedule-post-where-unique.input';
import { Type } from 'class-transformer';
import { CspSchedulePostCreateWithoutCoverageRulesInput } from './csp-schedule-post-create-without-coverage-rules.input';

@InputType()
export class CspSchedulePostCreateOrConnectWithoutCoverageRulesInput {

    @Field(() => CspSchedulePostWhereUniqueInput, {nullable:false})
    @Type(() => CspSchedulePostWhereUniqueInput)
    where!: Prisma.AtLeast<CspSchedulePostWhereUniqueInput, 'id' | 'unitId_code'>;

    @Field(() => CspSchedulePostCreateWithoutCoverageRulesInput, {nullable:false})
    @Type(() => CspSchedulePostCreateWithoutCoverageRulesInput)
    create!: CspSchedulePostCreateWithoutCoverageRulesInput;
}
