import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';

@InputType()
export class CspShiftHandoffCountOrderByAggregateInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    facilityId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    fromShiftCode?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    toShiftCode?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    handoffAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    acknowledgedByUserId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    acknowledgedAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    note?: keyof typeof SortOrder;
}
