import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitUpdateWithoutCoverageRulesInput } from './csp-schedule-unit-update-without-coverage-rules.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitCreateWithoutCoverageRulesInput } from './csp-schedule-unit-create-without-coverage-rules.input';
import { CspScheduleUnitWhereInput } from './csp-schedule-unit-where.input';

@InputType()
export class CspScheduleUnitUpsertWithoutCoverageRulesInput {

    @Field(() => CspScheduleUnitUpdateWithoutCoverageRulesInput, {nullable:false})
    @Type(() => CspScheduleUnitUpdateWithoutCoverageRulesInput)
    update!: CspScheduleUnitUpdateWithoutCoverageRulesInput;

    @Field(() => CspScheduleUnitCreateWithoutCoverageRulesInput, {nullable:false})
    @Type(() => CspScheduleUnitCreateWithoutCoverageRulesInput)
    create!: CspScheduleUnitCreateWithoutCoverageRulesInput;

    @Field(() => CspScheduleUnitWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereInput)
    where?: CspScheduleUnitWhereInput;
}
