import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionUpdateWithoutReplacementsInput } from './csp-schedule-revision-update-without-replacements.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionCreateWithoutReplacementsInput } from './csp-schedule-revision-create-without-replacements.input';
import { CspScheduleRevisionWhereInput } from './csp-schedule-revision-where.input';

@InputType()
export class CspScheduleRevisionUpsertWithoutReplacementsInput {

    @Field(() => CspScheduleRevisionUpdateWithoutReplacementsInput, {nullable:false})
    @Type(() => CspScheduleRevisionUpdateWithoutReplacementsInput)
    update!: CspScheduleRevisionUpdateWithoutReplacementsInput;

    @Field(() => CspScheduleRevisionCreateWithoutReplacementsInput, {nullable:false})
    @Type(() => CspScheduleRevisionCreateWithoutReplacementsInput)
    create!: CspScheduleRevisionCreateWithoutReplacementsInput;

    @Field(() => CspScheduleRevisionWhereInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereInput)
    where?: CspScheduleRevisionWhereInput;
}
