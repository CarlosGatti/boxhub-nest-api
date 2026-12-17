import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspSchedulePostCreateInput } from './csp-schedule-post-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspSchedulePostArgs {

    @Field(() => CspSchedulePostCreateInput, {nullable:false})
    @Type(() => CspSchedulePostCreateInput)
    data!: CspSchedulePostCreateInput;
}
