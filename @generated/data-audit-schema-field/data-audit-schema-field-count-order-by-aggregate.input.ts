import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';

@InputType()
export class DataAuditSchemaFieldCountOrderByAggregateInput {

    @Field(() => SortOrder, {nullable:true})
    id?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    auditRunId?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    fieldPath?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    detectedTypes?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    occurrenceCount?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    profileCoverage?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    classification?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    expectedPublic?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    academyUseful?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    sampleValueMasked?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    notes?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;
}
