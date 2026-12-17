import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { CspScheduleRevisionCreateNestedOneWithoutIdempotencyKeysInput } from '../csp-schedule-revision/csp-schedule-revision-create-nested-one-without-idempotency-keys.input';

@InputType()
export class CspScheduleIdempotencyCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => String, {nullable:false})
    key!: string;

    @Field(() => String, {nullable:false})
    operation!: string;

    @Field(() => GraphQLJSON, {nullable:true})
    result?: any;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => CspScheduleRevisionCreateNestedOneWithoutIdempotencyKeysInput, {nullable:true})
    revision?: CspScheduleRevisionCreateNestedOneWithoutIdempotencyKeysInput;
}
