import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspHousingDayroomCount {

    @Field(() => Int, {nullable:false})
    tiers?: number;
}
