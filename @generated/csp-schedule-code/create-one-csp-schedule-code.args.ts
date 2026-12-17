import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleCodeCreateInput } from './csp-schedule-code-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspScheduleCodeArgs {

    @Field(() => CspScheduleCodeCreateInput, {nullable:false})
    @Type(() => CspScheduleCodeCreateInput)
    data!: CspScheduleCodeCreateInput;
}
