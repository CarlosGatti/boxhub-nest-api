import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';

@InputType()
export class CspScheduleIdempotencyUncheckedCreateInput {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:false})
    unitId!: string;

    @Field(() => String, {nullable:false})
    key!: string;

    @Field(() => String, {nullable:true})
    revisionId?: string;

    @Field(() => String, {nullable:false})
    operation!: string;

    @Field(() => GraphQLJSON, {nullable:true})
    result?: any;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;
}
