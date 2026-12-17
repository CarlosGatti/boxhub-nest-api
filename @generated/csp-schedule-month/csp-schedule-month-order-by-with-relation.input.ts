import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { CspScheduleUnitOrderByWithRelationInput } from '../csp-schedule-unit/csp-schedule-unit-order-by-with-relation.input';
import { CspScheduleRevisionOrderByRelationAggregateInput } from '../csp-schedule-revision/csp-schedule-revision-order-by-relation-aggregate.input';
import { CspScheduleRevisionOrderByWithRelationInput } from '../csp-schedule-revision/csp-schedule-revision-order-by-with-relation.input';

@InputType()
export class CspScheduleMonthOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    unitId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    year?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    month?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    publishedRevisionId?: SortOrderInput;

    @Field(() => CspScheduleUnitOrderByWithRelationInput, {nullable:true})
    unit?: CspScheduleUnitOrderByWithRelationInput;

    @Field(() => CspScheduleRevisionOrderByRelationAggregateInput, {nullable:true})
    revisions?: CspScheduleRevisionOrderByRelationAggregateInput;

    @Field(() => CspScheduleRevisionOrderByWithRelationInput, {nullable:true})
    publishedRevision?: CspScheduleRevisionOrderByWithRelationInput;
}
