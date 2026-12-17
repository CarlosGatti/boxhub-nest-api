import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { CspScheduleIdempotencyCreateManyInput } from './csp-schedule-idempotency-create-many.input';
import { Type } from 'class-transformer';

@ArgsType()
export class CreateManyCspScheduleIdempotencyArgs {

    @Field(() => [CspScheduleIdempotencyCreateManyInput], {nullable:false})
    @Type(() => CspScheduleIdempotencyCreateManyInput)
    data!: Array<CspScheduleIdempotencyCreateManyInput>;

    @Field(() => Boolean, {nullable:true})
    skipDuplicates?: boolean;
}
