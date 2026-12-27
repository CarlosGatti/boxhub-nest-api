import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';

@ObjectType()
export class CspShiftHandoffRequestMinAggregate {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:true})
    handoffId?: string;

    @Field(() => String, {nullable:true})
    requestId?: string;
}
