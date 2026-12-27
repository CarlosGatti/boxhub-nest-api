import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';

@InputType()
export class CspDisplayProfileSumOrderByAggregateInput {

    @Field(() => SortOrder, {nullable:true})
    refreshSeconds?: keyof typeof SortOrder;
}
