import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspHousingTierSumAggregate {

    @Field(() => Int, {nullable:true})
    sortOrder?: number;
}
