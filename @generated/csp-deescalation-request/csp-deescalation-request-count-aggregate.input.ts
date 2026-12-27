import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class CspDeescalationRequestCountAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    facilityId?: true;

    @Field(() => Boolean, {nullable:true})
    publicId?: true;

    @Field(() => Boolean, {nullable:true})
    inmateId?: true;

    @Field(() => Boolean, {nullable:true})
    status?: true;

    @Field(() => Boolean, {nullable:true})
    lockVersion?: true;

    @Field(() => Boolean, {nullable:true})
    requestedAt?: true;

    @Field(() => Boolean, {nullable:true})
    requestedByUserId?: true;

    @Field(() => Boolean, {nullable:true})
    assignedTeamLabel?: true;

    @Field(() => Boolean, {nullable:true})
    reviewedAt?: true;

    @Field(() => Boolean, {nullable:true})
    completedAt?: true;

    @Field(() => Boolean, {nullable:true})
    administrativeNote?: true;

    @Field(() => Boolean, {nullable:true})
    createdShiftCode?: true;

    @Field(() => Boolean, {nullable:true})
    responsibleTeamLabel?: true;

    @Field(() => Boolean, {nullable:true})
    _all?: true;
}
