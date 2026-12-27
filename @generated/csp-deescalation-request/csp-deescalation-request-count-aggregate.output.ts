import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspDeescalationRequestCountAggregate {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    facilityId!: number;

    @Field(() => Int, {nullable:false})
    publicId!: number;

    @Field(() => Int, {nullable:false})
    inmateId!: number;

    @Field(() => Int, {nullable:false})
    status!: number;

    @Field(() => Int, {nullable:false})
    lockVersion!: number;

    @Field(() => Int, {nullable:false})
    requestedAt!: number;

    @Field(() => Int, {nullable:false})
    requestedByUserId!: number;

    @Field(() => Int, {nullable:false})
    assignedTeamLabel!: number;

    @Field(() => Int, {nullable:false})
    reviewedAt!: number;

    @Field(() => Int, {nullable:false})
    completedAt!: number;

    @Field(() => Int, {nullable:false})
    administrativeNote!: number;

    @Field(() => Int, {nullable:false})
    createdShiftCode!: number;

    @Field(() => Int, {nullable:false})
    responsibleTeamLabel!: number;

    @Field(() => Int, {nullable:false})
    _all!: number;
}
