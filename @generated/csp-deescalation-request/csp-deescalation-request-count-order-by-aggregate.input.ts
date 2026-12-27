import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';

@InputType()
export class CspDeescalationRequestCountOrderByAggregateInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    facilityId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    publicId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    inmateId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    status?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    lockVersion?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    requestedAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    requestedByUserId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    assignedTeamLabel?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    reviewedAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    completedAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    administrativeNote?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdShiftCode?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    responsibleTeamLabel?: keyof typeof SortOrder;
}
