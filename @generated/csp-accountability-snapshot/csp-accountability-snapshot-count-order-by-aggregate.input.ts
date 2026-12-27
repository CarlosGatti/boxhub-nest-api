import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';

@InputType()
export class CspAccountabilitySnapshotCountOrderByAggregateInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    facilityId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    capturedAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    onGround?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    offGround?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    headcount?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    unverifiedCount?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    reconciliationRequired?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    source?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    metadata?: keyof typeof SortOrder;
}
