import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspDeescalationRequestEventSumAggregate {

    @Field(() => Int, {nullable:true})
    actorUserId?: number;
}
