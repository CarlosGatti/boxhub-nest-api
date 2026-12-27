import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';

@InputType()
export class CspInmateTemporaryStatusCountOrderByAggregateInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    inmateId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    statusKind?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    effectiveAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    endedAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    note?: keyof typeof SortOrder;
}
