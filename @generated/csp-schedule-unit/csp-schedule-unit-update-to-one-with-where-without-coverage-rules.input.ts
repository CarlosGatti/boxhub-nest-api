import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleUnitWhereInput } from './csp-schedule-unit-where.input';
import { Type } from 'class-transformer';
import { CspScheduleUnitUpdateWithoutCoverageRulesInput } from './csp-schedule-unit-update-without-coverage-rules.input';

@InputType()
export class CspScheduleUnitUpdateToOneWithWhereWithoutCoverageRulesInput {

    @Field(() => CspScheduleUnitWhereInput, {nullable:true})
    @Type(() => CspScheduleUnitWhereInput)
    where?: CspScheduleUnitWhereInput;

    @Field(() => CspScheduleUnitUpdateWithoutCoverageRulesInput, {nullable:false})
    @Type(() => CspScheduleUnitUpdateWithoutCoverageRulesInput)
    data!: CspScheduleUnitUpdateWithoutCoverageRulesInput;
}
