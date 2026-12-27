import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';

@InputType()
export class CspAdministrativeAreaSumOrderByAggregateInput {

    @Field(() => SortOrder, {nullable:true})
    sortOrder?: keyof typeof SortOrder;
}
