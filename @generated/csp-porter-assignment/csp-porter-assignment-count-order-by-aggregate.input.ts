import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';

@InputType()
export class CspPorterAssignmentCountOrderByAggregateInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    facilityId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    positionId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    inmateId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    status?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    lockVersion?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    voluntaryParticipationConfirmedAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    assignedAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    endedAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    assignedByUserId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    endedByUserId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    endReason?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    administrativeNote?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    replacesAssignmentId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;
}
