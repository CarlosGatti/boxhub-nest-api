import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleRevisionCreateInput } from './csp-schedule-revision-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspScheduleRevisionArgs {

    @Field(() => CspScheduleRevisionCreateInput, {nullable:false})
    @Type(() => CspScheduleRevisionCreateInput)
    data!: CspScheduleRevisionCreateInput;
}
