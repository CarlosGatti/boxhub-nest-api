import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';

@ObjectType()
export class CspScheduleIdempotencyMinAggregate {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:true})
    unitId?: string;

    @Field(() => String, {nullable:true})
    key?: string;

    @Field(() => String, {nullable:true})
    revisionId?: string;

    @Field(() => String, {nullable:true})
    operation?: string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;
}
