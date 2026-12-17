import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { CspScheduleUnitWhereUniqueInput } from './csp-schedule-unit-where-unique.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateWithoutCoverageRulesInput } from './csp-schedule-unit-create-without-coverage-rules.input';

@InputType()
export class CspScheduleUnitCreateOrConnectWithoutCoverageRulesInput {

    @Field(() => CspScheduleUnitWhereUniqueInput, {nullable:false})
    @Type(() => CspScheduleUnitWhereUniqueInput)
    where!: Prisma.AtLeast<CspScheduleUnitWhereUniqueInput, 'id' | 'code'>;

    @Field(() => CspScheduleUnitCreateWithoutCoverageRulesInput, {nullable:false})
    @Type(() => CspScheduleUnitCreateWithoutCoverageRulesInput)
    create!: CspScheduleUnitCreateWithoutCoverageRulesInput;
}
