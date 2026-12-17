import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleRevisionWhereInput } from './csp-schedule-revision-where.input';
import { Type } from 'class-transformer';
import { CspScheduleRevisionUpdateWithoutIdempotencyKeysInput } from './csp-schedule-revision-update-without-idempotency-keys.input';

@InputType()
export class CspScheduleRevisionUpdateToOneWithWhereWithoutIdempotencyKeysInput {

    @Field(() => CspScheduleRevisionWhereInput, {nullable:true})
    @Type(() => CspScheduleRevisionWhereInput)
    where?: CspScheduleRevisionWhereInput;

    @Field(() => CspScheduleRevisionUpdateWithoutIdempotencyKeysInput, {nullable:false})
    @Type(() => CspScheduleRevisionUpdateWithoutIdempotencyKeysInput)
    data!: CspScheduleRevisionUpdateWithoutIdempotencyKeysInput;
}
