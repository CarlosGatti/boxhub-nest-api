import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';

@ObjectType()
export class DataAuditSchemaFieldCountAggregate {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    auditRunId!: number;

    @Field(() => Int, {nullable:false})
    fieldPath!: number;

    @Field(() => Int, {nullable:false})
    detectedTypes!: number;

    @Field(() => Int, {nullable:false})
    occurrenceCount!: number;

    @Field(() => Int, {nullable:false})
    profileCoverage!: number;

    @Field(() => Int, {nullable:false})
    classification!: number;

    @Field(() => Int, {nullable:false})
    expectedPublic!: number;

    @Field(() => Int, {nullable:false})
    academyUseful!: number;

    @Field(() => Int, {nullable:false})
    sampleValueMasked!: number;

    @Field(() => Int, {nullable:false})
    notes!: number;

    @Field(() => Int, {nullable:false})
    createdAt!: number;

    @Field(() => Int, {nullable:false})
    updatedAt!: number;

    @Field(() => Int, {nullable:false})
    _all!: number;
}
