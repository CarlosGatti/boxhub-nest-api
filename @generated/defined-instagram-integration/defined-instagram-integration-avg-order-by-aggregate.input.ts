import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';

@InputType()
export class DefinedInstagramIntegrationAvgOrderByAggregateInput {

    @Field(() => SortOrder, {nullable:true})
    organizationId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    homepageLimit?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    connectedByUserId?: keyof typeof SortOrder;
}
