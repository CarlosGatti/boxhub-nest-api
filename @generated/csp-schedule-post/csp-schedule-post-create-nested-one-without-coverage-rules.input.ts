import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspSchedulePostCreateWithoutCoverageRulesInput } from './csp-schedule-post-create-without-coverage-rules.input';
import { Type } from 'class-transformer';
import { CspSchedulePostCreateOrConnectWithoutCoverageRulesInput } from './csp-schedule-post-create-or-connect-without-coverage-rules.input';
import { Prisma } from '@prisma/client';
import { CspSchedulePostWhereUniqueInput } from './csp-schedule-post-where-unique.input';

@InputType()
export class CspSchedulePostCreateNestedOneWithoutCoverageRulesInput {

    @Field(() => CspSchedulePostCreateWithoutCoverageRulesInput, {nullable:true})
    @Type(() => CspSchedulePostCreateWithoutCoverageRulesInput)
    create?: CspSchedulePostCreateWithoutCoverageRulesInput;

    @Field(() => CspSchedulePostCreateOrConnectWithoutCoverageRulesInput, {nullable:true})
    @Type(() => CspSchedulePostCreateOrConnectWithoutCoverageRulesInput)
    connectOrCreate?: CspSchedulePostCreateOrConnectWithoutCoverageRulesInput;

    @Field(() => CspSchedulePostWhereUniqueInput, {nullable:true})
    @Type(() => CspSchedulePostWhereUniqueInput)
    connect?: Prisma.AtLeast<CspSchedulePostWhereUniqueInput, 'id' | 'unitId_code'>;
}
