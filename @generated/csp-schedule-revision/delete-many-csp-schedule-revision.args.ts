import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleRevisionWhereInput } from './csp-schedule-revision-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspScheduleRevisionArgs {

    @Field(() => CspScheduleRevisionWhereInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereInput)
    where?: CspScheduleRevisionWhereInput;
}
