import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';

@ObjectType()
export class CspPorterPositionAvgAggregate {

    @Field(() => Float, {nullable:true})
    maxActiveAssignments?: number;
}
