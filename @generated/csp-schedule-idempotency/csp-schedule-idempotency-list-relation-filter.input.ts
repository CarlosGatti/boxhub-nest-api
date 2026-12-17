import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { CspScheduleIdempotencyWhereInput } from './csp-schedule-idempotency-where.input';

@InputType()
export class CspScheduleIdempotencyListRelationFilter {

    @Field(() => CspScheduleIdempotencyWhereInput, {nullable:true})
    every?: CspScheduleIdempotencyWhereInput;

    @Field(() => CspScheduleIdempotencyWhereInput, {nullable:true})
    some?: CspScheduleIdempotencyWhereInput;

    @Field(() => CspScheduleIdempotencyWhereInput, {nullable:true})
    none?: CspScheduleIdempotencyWhereInput;
}
