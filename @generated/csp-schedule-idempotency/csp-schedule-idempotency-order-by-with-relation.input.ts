import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspScheduleRevisionOrderByWithRelationInput } from '../csp-schedule-revision/csp-schedule-revision-order-by-with-relation.input';

@InputType()
export class CspScheduleIdempotencyOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    unitId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    key?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    revisionId?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    operation?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    result?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => CspScheduleRevisionOrderByWithRelationInput, {nullable:true})
    revision?: CspScheduleRevisionOrderByWithRelationInput;
}
