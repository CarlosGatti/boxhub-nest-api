import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspHousingAssignmentSumAggregate {

    @Field(() => Int, {nullable:true})
    verifiedByUserId?: number;
}
