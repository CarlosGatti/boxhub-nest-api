import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { DataAuditShareCountOrderByAggregateInput } from './data-audit-share-count-order-by-aggregate.input';
import { DataAuditShareAvgOrderByAggregateInput } from './data-audit-share-avg-order-by-aggregate.input';
import { DataAuditShareMaxOrderByAggregateInput } from './data-audit-share-max-order-by-aggregate.input';
import { DataAuditShareMinOrderByAggregateInput } from './data-audit-share-min-order-by-aggregate.input';
import { DataAuditShareSumOrderByAggregateInput } from './data-audit-share-sum-order-by-aggregate.input';

@InputType()
export class DataAuditShareOrderByWithAggregationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    auditRunId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    token?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    title?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    recipientName?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    personalMessage?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    inviteCtaLabel?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    invitePath?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    reportPayload?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    createdByUserId?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    viewCount?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    lastViewedAt?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    expiresAt?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    revokedAt?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => DataAuditShareCountOrderByAggregateInput, {nullable:true})
    _count?: DataAuditShareCountOrderByAggregateInput;

    @Field(() => DataAuditShareAvgOrderByAggregateInput, {nullable:true})
    _avg?: DataAuditShareAvgOrderByAggregateInput;

    @Field(() => DataAuditShareMaxOrderByAggregateInput, {nullable:true})
    _max?: DataAuditShareMaxOrderByAggregateInput;

    @Field(() => DataAuditShareMinOrderByAggregateInput, {nullable:true})
    _min?: DataAuditShareMinOrderByAggregateInput;

    @Field(() => DataAuditShareSumOrderByAggregateInput, {nullable:true})
    _sum?: DataAuditShareSumOrderByAggregateInput;
}
