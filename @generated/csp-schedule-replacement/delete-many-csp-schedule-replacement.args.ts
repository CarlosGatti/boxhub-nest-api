import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleReplacementWhereInput } from './csp-schedule-replacement-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspScheduleReplacementArgs {

    @Field(() => CspScheduleReplacementWhereInput, {nullable:true})
    @Type(() => CspScheduleReplacementWhereInput)
    where?: CspScheduleReplacementWhereInput;
}
