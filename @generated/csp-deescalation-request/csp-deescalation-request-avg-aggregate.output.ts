import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';

@ObjectType()
export class CspDeescalationRequestAvgAggregate {

    @Field(() => Float, {nullable:true})
    lockVersion?: number;

    @Field(() => Float, {nullable:true})
    requestedByUserId?: number;
}
