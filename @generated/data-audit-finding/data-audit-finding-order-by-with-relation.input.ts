import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { DataAuditRunOrderByWithRelationInput } from '../data-audit-run/data-audit-run-order-by-with-relation.input';
import { DataAuditProfileOrderByWithRelationInput } from '../data-audit-profile/data-audit-profile-order-by-with-relation.input';

@InputType()
export class DataAuditFindingOrderByWithRelationInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    auditRunId?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    profileId?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    category?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    severity?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    status?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    ruleCode?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    title?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    description?: keyof typeof SortOrder;

    @Field(() => SortOrderInput, {nullable:true})
    fieldPath?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    expectedValue?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    actualValue?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    evidence?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    recommendation?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    reviewedByUserId?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    reviewedAt?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    reviewNote?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => DataAuditRunOrderByWithRelationInput, {nullable:true})
    auditRun?: DataAuditRunOrderByWithRelationInput;

    @Field(() => DataAuditProfileOrderByWithRelationInput, {nullable:true})
    profile?: DataAuditProfileOrderByWithRelationInput;
}
