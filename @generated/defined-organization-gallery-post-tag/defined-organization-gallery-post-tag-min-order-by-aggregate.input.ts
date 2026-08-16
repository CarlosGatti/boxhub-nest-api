import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';

@InputType()
export class DefinedOrganizationGalleryPostTagMinOrderByAggregateInput {

    @Field(() => SortOrder, {nullable:true})
    galleryPostId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    galleryTagId?: keyof typeof SortOrder;
}
