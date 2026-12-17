import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionWhereInput } from './csp-schedule-revision-where.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionUpdateWithoutReplacementsInput } from './csp-schedule-revision-update-without-replacements.input';

@InputType()
export class CspScheduleRevisionUpdateToOneWithWhereWithoutReplacementsInput {

    @Field(() => CspScheduleRevisionWhereInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereInput)
    where?: CspScheduleRevisionWhereInput;

    @Field(() => CspScheduleRevisionUpdateWithoutReplacementsInput, {nullable:false})
    @Type(() => CspScheduleRevisionUpdateWithoutReplacementsInput)
    data!: CspScheduleRevisionUpdateWithoutReplacementsInput;
}
