import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class CspPorterAssignmentCountAggregate {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    facilityId!: number;

    @Field(() => Int, {nullable:false})
    positionId!: number;

    @Field(() => Int, {nullable:false})
    inmateId!: number;

    @Field(() => Int, {nullable:false})
    status!: number;

    @Field(() => Int, {nullable:false})
    lockVersion!: number;

    @Field(() => Int, {nullable:false})
    voluntaryParticipationConfirmedAt!: number;

    @Field(() => Int, {nullable:false})
    assignedAt!: number;

    @Field(() => Int, {nullable:false})
    endedAt!: number;

    @Field(() => Int, {nullable:false})
    assignedByUserId!: number;

    @Field(() => Int, {nullable:false})
    endedByUserId!: number;

    @Field(() => Int, {nullable:false})
    endReason!: number;

    @Field(() => Int, {nullable:false})
    administrativeNote!: number;

    @Field(() => Int, {nullable:false})
    replacesAssignmentId!: number;

    @Field(() => Int, {nullable:false})
    createdAt!: number;

    @Field(() => Int, {nullable:false})
    updatedAt!: number;

    @Field(() => Int, {nullable:false})
    _all!: number;
}
