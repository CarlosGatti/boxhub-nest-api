import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { SortOrder } from '../prisma/sort-order.enum';
import { SortOrderInput } from '../prisma/sort-order.input';
import { DataAuditRunOrderByWithRelationInput } from '../data-audit-run/data-audit-run-order-by-with-relation.input';

@InputType()
export class DataAuditSchemaFieldOrderByWithRelationInput {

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

    @Field(() => SortOrderInput, {nullable:true})
    expectedPublic?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    academyUseful?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    sampleValueMasked?: SortOrderInput;

    @Field(() => SortOrderInput, {nullable:true})
    notes?: SortOrderInput;

    @Field(() => SortOrder, {nullable:true})
    createdAt?: keyof typeof SortOrder;

    @Field(() => SortOrder, {nullable:true})
    updatedAt?: keyof typeof SortOrder;

    @Field(() => DataAuditRunOrderByWithRelationInput, {nullable:true})
    auditRun?: DataAuditRunOrderByWithRelationInput;
}
