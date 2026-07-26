import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';

@InputType()
export class DataAuditRunAvgOrderByAggregateInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    requestedByUserId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    requestCount?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    profileCount?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    agentCount?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    lenderCount?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    newProfileCount?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    changedProfileCount?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    removedProfileCount?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    discrepancyCount?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    exposureFindingCount?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    schemaFieldCount?: keyof typeof SortOrder;
}
