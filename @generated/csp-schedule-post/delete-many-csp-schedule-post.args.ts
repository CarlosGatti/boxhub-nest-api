import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspSchedulePostWhereInput } from './csp-schedule-post-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspSchedulePostArgs {

    @Field(() => CspSchedulePostWhereInput, {nullable:true})
    @Type(() => CspSchedulePostWhereInput)
    where?: CspSchedulePostWhereInput;
}
