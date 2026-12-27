import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspPorterAssignmentCountAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    facilityId?: true;

    @Field(() => Boolean, {nullable:true})
    positionId?: true;

    @Field(() => Boolean, {nullable:true})
    inmateId?: true;

    @Field(() => Boolean, {nullable:true})
    status?: true;

    @Field(() => Boolean, {nullable:true})
    lockVersion?: true;

    @Field(() => Boolean, {nullable:true})
    voluntaryParticipationConfirmedAt?: true;

    @Field(() => Boolean, {nullable:true})
    assignedAt?: true;

    @Field(() => Boolean, {nullable:true})
    endedAt?: true;

    @Field(() => Boolean, {nullable:true})
    assignedByUserId?: true;

    @Field(() => Boolean, {nullable:true})
    endedByUserId?: true;

    @Field(() => Boolean, {nullable:true})
    endReason?: true;

    @Field(() => Boolean, {nullable:true})
    administrativeNote?: true;

    @Field(() => Boolean, {nullable:true})
    replacesAssignmentId?: true;

    @Field(() => Boolean, {nullable:true})
    createdAt?: true;

    @Field(() => Boolean, {nullable:true})
    updatedAt?: true;

    @Field(() => Boolean, {nullable:true})
    _all?: true;
}
