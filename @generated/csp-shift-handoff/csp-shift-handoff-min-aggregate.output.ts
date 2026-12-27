import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspShiftHandoffMinAggregate {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:true})
    facilityId?: string;

    @Field(() => String, {nullable:true})
    fromShiftCode?: string;

    @Field(() => String, {nullable:true})
    toShiftCode?: string;

    @Field(() => Date, {nullable:true})
    handoffAt?: Date | string;

    @Field(() => Int, {nullable:true})
    acknowledgedByUserId?: number;

    @Field(() => Date, {nullable:true})
    acknowledgedAt?: Date | string;

    @Field(() => String, {nullable:true})
    note?: string;
}
