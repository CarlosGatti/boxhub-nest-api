import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';

@InputType()
export class DataAuditSchemaFieldCountAggregateInput {

    @Field(() => Boolean, {nullable:true})
    id?: true;

    @Field(() => Boolean, {nullable:true})
    auditRunId?: true;

    @Field(() => Boolean, {nullable:true})
    fieldPath?: true;

    @Field(() => Boolean, {nullable:true})
    detectedTypes?: true;

    @Field(() => Boolean, {nullable:true})
    occurrenceCount?: true;

    @Field(() => Boolean, {nullable:true})
    profileCoverage?: true;

    @Field(() => Boolean, {nullable:true})
    classification?: true;

    @Field(() => Boolean, {nullable:true})
    expectedPublic?: true;

    @Field(() => Boolean, {nullable:true})
    academyUseful?: true;

    @Field(() => Boolean, {nullable:true})
    sampleValueMasked?: true;

    @Field(() => Boolean, {nullable:true})
    notes?: true;

    @Field(() => Boolean, {nullable:true})
    createdAt?: true;

    @Field(() => Boolean, {nullable:true})
    updatedAt?: true;

    @Field(() => Boolean, {nullable:true})
    _all?: true;
}
