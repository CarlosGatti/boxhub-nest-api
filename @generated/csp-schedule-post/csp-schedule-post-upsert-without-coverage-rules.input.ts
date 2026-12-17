import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspSchedulePostUpdateWithoutCoverageRulesInput } from './csp-schedule-post-update-without-coverage-rules.input';
import { Type } from 'class-transformer';
import { CspSchedulePostCreateWithoutCoverageRulesInput } from './csp-schedule-post-create-without-coverage-rules.input';
import { CspSchedulePostWhereInput } from './csp-schedule-post-where.input';

@InputType()
export class CspSchedulePostUpsertWithoutCoverageRulesInput {

    @Field(() => CspSchedulePostUpdateWithoutCoverageRulesInput, {nullable:false})
    @Type(() => CspSchedulePostUpdateWithoutCoverageRulesInput)
    update!: CspSchedulePostUpdateWithoutCoverageRulesInput;

    @Field(() => CspSchedulePostCreateWithoutCoverageRulesInput, {nullable:false})
    @Type(() => CspSchedulePostCreateWithoutCoverageRulesInput)
    create!: CspSchedulePostCreateWithoutCoverageRulesInput;

    @Field(() => CspSchedulePostWhereInput, {nullable:true})
    @Type(() => CspSchedulePostWhereInput)
    where?: CspSchedulePostWhereInput;
}
