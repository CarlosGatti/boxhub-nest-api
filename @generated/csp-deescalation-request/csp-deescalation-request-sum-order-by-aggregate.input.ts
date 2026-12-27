import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';

@InputType()
export class CspDeescalationRequestSumOrderByAggregateInput {

    @Field(() => SortOrder, {nullable:true})
    lockVersion?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    requestedByUserId?: keyof typeof SortOrder;
}
