import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';

@ObjectType()
export class CspPorterAssignmentAvgAggregate {

    @Field(() => Float, {nullable:true})
    lockVersion?: number;

    @Field(() => Float, {nullable:true})
    assignedByUserId?: number;

    @Field(() => Float, {nullable:true})
    endedByUserId?: number;
}
