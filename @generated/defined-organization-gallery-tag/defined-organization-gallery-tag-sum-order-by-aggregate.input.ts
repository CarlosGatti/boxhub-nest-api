import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';

@InputType()
export class DefinedOrganizationGalleryTagSumOrderByAggregateInput {

    @Field(() => SortOrder, {nullable:true})
    organizationId?: keyof typeof SortOrder;
}
