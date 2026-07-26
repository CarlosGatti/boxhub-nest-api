import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { Float } from '@nestjs/graphql';
import { DataAuditFieldClassification } from '../prisma/data-audit-field-classification.enum';
import { DataAuditSchemaFieldCountAggregate } from './data-audit-schema-field-count-aggregate.output';
import { DataAuditSchemaFieldAvgAggregate } from './data-audit-schema-field-avg-aggregate.output';
import { DataAuditSchemaFieldSumAggregate } from './data-audit-schema-field-sum-aggregate.output';
import { DataAuditSchemaFieldMinAggregate } from './data-audit-schema-field-min-aggregate.output';
import { DataAuditSchemaFieldMaxAggregate } from './data-audit-schema-field-max-aggregate.output';

@ObjectType()
export class DataAuditSchemaFieldGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    auditRunId!: number;

    @Field(() => String, {nullable:false})
    fieldPath!: string;

    @Field(() => GraphQLJSON, {nullable:false})
    detectedTypes!: any;

    @Field(() => Int, {nullable:false})
    occurrenceCount!: number;

    @Field(() => Float, {nullable:false})
    profileCoverage!: number;

    @Field(() => DataAuditFieldClassification, {nullable:false})
    classification!: keyof typeof DataAuditFieldClassification;

    @Field(() => Boolean, {nullable:true})
    expectedPublic?: boolean;

    @Field(() => Boolean, {nullable:true})
    academyUseful?: boolean;

    @Field(() => String, {nullable:true})
    sampleValueMasked?: string;

    @Field(() => String, {nullable:true})
    notes?: string;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => DataAuditSchemaFieldCountAggregate, {nullable:true})
    _count?: DataAuditSchemaFieldCountAggregate;

    @Field(() => DataAuditSchemaFieldAvgAggregate, {nullable:true})
    _avg?: DataAuditSchemaFieldAvgAggregate;

    @Field(() => DataAuditSchemaFieldSumAggregate, {nullable:true})
    _sum?: DataAuditSchemaFieldSumAggregate;

    @Field(() => DataAuditSchemaFieldMinAggregate, {nullable:true})
    _min?: DataAuditSchemaFieldMinAggregate;

    @Field(() => DataAuditSchemaFieldMaxAggregate, {nullable:true})
    _max?: DataAuditSchemaFieldMaxAggregate;
}
