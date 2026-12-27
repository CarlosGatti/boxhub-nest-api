import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspHousingAssignmentMaxAggregate {

    @Field(() => String, {nullable:true})
    id?: string;

    @Field(() => String, {nullable:true})
    inmateId?: string;

    @Field(() => String, {nullable:true})
    cellId?: string;

    @Field(() => Date, {nullable:true})
    startedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    endedAt?: Date | string;

    @Field(() => Date, {nullable:true})
    verifiedAt?: Date | string;

    @Field(() => Int, {nullable:true})
    verifiedByUserId?: number;

    @Field(() => String, {nullable:true})
    note?: string;
}
