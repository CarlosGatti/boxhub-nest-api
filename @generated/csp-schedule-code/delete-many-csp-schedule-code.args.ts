import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleCodeWhereInput } from './csp-schedule-code-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspScheduleCodeArgs {

    @Field(() => CspScheduleCodeWhereInput, {nullable:true})
    @Type(() => CspScheduleCodeWhereInput)
    where?: CspScheduleCodeWhereInput;
}
