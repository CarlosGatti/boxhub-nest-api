import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';

@InputType()
export class DataAuditProfileAvgOrderByAggregateInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    auditRunId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    yearsInBusiness?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    yearsInArea?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    contractsCompleted?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    documentReferenceCount?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    profileCompleteness?: keyof typeof SortOrder;
}
