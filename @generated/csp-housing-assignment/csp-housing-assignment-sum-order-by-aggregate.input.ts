import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';

@InputType()
export class CspHousingAssignmentSumOrderByAggregateInput {

    @Field(() => SortOrder, {nullable:true})
    verifiedByUserId?: keyof typeof SortOrder;
}
