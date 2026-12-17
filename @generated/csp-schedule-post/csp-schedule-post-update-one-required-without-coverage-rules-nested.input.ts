import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspSchedulePostCreateWithoutCoverageRulesInput } from './csp-schedule-post-create-without-coverage-rules.input';
import { Type } from 'class-transformer';
import { CspSchedulePostCreateOrConnectWithoutCoverageRulesInput } from './csp-schedule-post-create-or-connect-without-coverage-rules.input';
import { CspSchedulePostUpsertWithoutCoverageRulesInput } from './csp-schedule-post-upsert-without-coverage-rules.input';
import { Prisma } from '@prisma/client';
import { CspSchedulePostWhereUniqueInput } from './csp-schedule-post-where-unique.input';
import { CspSchedulePostUpdateToOneWithWhereWithoutCoverageRulesInput } from './csp-schedule-post-update-to-one-with-where-without-coverage-rules.input';

@InputType()
export class CspSchedulePostUpdateOneRequiredWithoutCoverageRulesNestedInput {

    @Field(() => CspSchedulePostCreateWithoutCoverageRulesInput, {nullable:true})
    @Type(() => CspSchedulePostCreateWithoutCoverageRulesInput)
    create?: CspSchedulePostCreateWithoutCoverageRulesInput;

    @Field(() => CspSchedulePostCreateOrConnectWithoutCoverageRulesInput, {nullable:true})
    @Type(() => CspSchedulePostCreateOrConnectWithoutCoverageRulesInput)
    connectOrCreate?: CspSchedulePostCreateOrConnectWithoutCoverageRulesInput;

    @Field(() => CspSchedulePostUpsertWithoutCoverageRulesInput, {nullable:true})
    @Type(() => CspSchedulePostUpsertWithoutCoverageRulesInput)
    upsert?: CspSchedulePostUpsertWithoutCoverageRulesInput;

    @Field(() => CspSchedulePostWhereUniqueInput, {nullable:true})
    @Type(() => CspSchedulePostWhereUniqueInput)
    connect?: Prisma.AtLeast<CspSchedulePostWhereUniqueInput, 'id' | 'unitId_code'>;

    @Field(() => CspSchedulePostUpdateToOneWithWhereWithoutCoverageRulesInput, {nullable:true})
    @Type(() => CspSchedulePostUpdateToOneWithWhereWithoutCoverageRulesInput)
    update?: CspSchedulePostUpdateToOneWithWhereWithoutCoverageRulesInput;
}
