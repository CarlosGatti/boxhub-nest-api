import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleIdempotencyCreateInput } from './csp-schedule-idempotency-create.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateOneCspScheduleIdempotencyArgs {

    @Field(() => CspScheduleIdempotencyCreateInput, {nullable:false})
    @Type(() => CspScheduleIdempotencyCreateInput)
    data!: CspScheduleIdempotencyCreateInput;
}
