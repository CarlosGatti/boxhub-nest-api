import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitCreateWithoutCoverageRulesInput } from './csp-schedule-unit-create-without-coverage-rules.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateOrConnectWithoutCoverageRulesInput } from './csp-schedule-unit-create-or-connect-without-coverage-rules.input';
import { CspScheduleUnitUpsertWithoutCoverageRulesInput } from './csp-schedule-unit-upsert-without-coverage-rules.input';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitWhereUniqueInput } from './csp-schedule-unit-where-unique.input';
import { CspScheduleUnitUpdateToOneWithWhereWithoutCoverageRulesInput } from './csp-schedule-unit-update-to-one-with-where-without-coverage-rules.input';

@InputType()
export class CspScheduleUnitUpdateOneRequiredWithoutCoverageRulesNestedInput {

    @Field(() => CspScheduleUnitCreateWithoutCoverageRulesInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateWithoutCoverageRulesInput)
    create?: CspScheduleUnitCreateWithoutCoverageRulesInput;

    @Field(() => CspScheduleUnitCreateOrConnectWithoutCoverageRulesInput, {nullable:true})
    @Type(() => CspScheduleUnitCreateOrConnectWithoutCoverageRulesInput)
    connectOrCreate?: CspScheduleUnitCreateOrConnectWithoutCoverageRulesInput;

    @Field(() => CspScheduleUnitUpsertWithoutCoverageRulesInput, {nullable:true})
    @Type(() => CspScheduleUnitUpsertWithoutCoverageRulesInput)
    upsert?: CspScheduleUnitUpsertWithoutCoverageRulesInput;

    @Field(() => CspScheduleUnitWhereUniqueInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereUniqueInput)
    connect?: Prisma.AtLeast<CspScheduleUnitWhereUniqueInput, 'id' | 'code'>;

    @Field(() => CspScheduleUnitUpdateToOneWithWhereWithoutCoverageRulesInput, {nullable:true})
    @Type(() => CspScheduleUnitUpdateToOneWithWhereWithoutCoverageRulesInput)
    update?: CspScheduleUnitUpdateToOneWithWhereWithoutCoverageRulesInput;
}
