import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleReplacementCreateInput } from './csp-schedule-replacement-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspScheduleReplacementArgs {

    @Field(() => CspScheduleReplacementCreateInput, {nullable:false})
    @Type(() => CspScheduleReplacementCreateInput)
    data!: CspScheduleReplacementCreateInput;
}
