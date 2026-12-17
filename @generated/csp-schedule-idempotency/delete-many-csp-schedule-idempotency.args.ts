import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleIdempotencyWhereInput } from './csp-schedule-idempotency-where.input';
import { Type } from 'class-transformer';

@ArgsType()
export class DeleteManyCspScheduleIdempotencyArgs {

    @Field(() => CspScheduleIdempotencyWhereInput, {nullable:true})
    @Type(() => CspScheduleIdempotencyWhereInput)
    where?: CspScheduleIdempotencyWhereInput;
}
