import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspSchedulePostWhereInput } from './csp-schedule-post-where.input';
import { Type } from 'class-transformer';
import { CspSchedulePostUpdateWithoutCoverageRulesInput } from './csp-schedule-post-update-without-coverage-rules.input';

@InputType()
export class CspSchedulePostUpdateToOneWithWhereWithoutCoverageRulesInput {

    @Field(() => CspSchedulePostWhereInput, {nullable:true})
    @Type(() => CspSchedulePostWhereInput)
    where?: CspSchedulePostWhereInput;

    @Field(() => CspSchedulePostUpdateWithoutCoverageRulesInput, {nullable:false})
    @Type(() => CspSchedulePostUpdateWithoutCoverageRulesInput)
    data!: CspSchedulePostUpdateWithoutCoverageRulesInput;
}
