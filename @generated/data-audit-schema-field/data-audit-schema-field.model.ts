import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { ID } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { Float } from '@nestjs/graphql';
import { DataAuditFieldClassification } from '../prisma/data-audit-field-classification.enum';
import { DataAuditRun } from '../data-audit-run/data-audit-run.model';

@ObjectType()
export class DataAuditSchemaField {

    @Field(() => ID, {nullable:false})
    id!: number;

    @Field(() => Int, {nullable:false})
    auditRunId!: number;

    @Field(() => String, {nullable:false})
    fieldPath!: string;

    @Field(() => GraphQLJSON, {nullable:false})
    detectedTypes!: any;

    @Field(() => Int, {nullable:false,defaultValue:0})
    occurrenceCount!: number;

    @Field(() => Float, {nullable:false,defaultValue:0})
    profileCoverage!: number;

    @Field(() => DataAuditFieldClassification, {nullable:false,defaultValue:'UNKNOWN'})
    classification!: keyof typeof DataAuditFieldClassification;

    @Field(() => Boolean, {nullable:true})
    expectedPublic!: boolean | null;

    @Field(() => Boolean, {nullable:true})
    academyUseful!: boolean | null;

    @Field(() => String, {nullable:true})
    sampleValueMasked!: string | null;

    @Field(() => String, {nullable:true})
    notes!: string | null;

    @Field(() => Date, {nullable:false})
    createdAt!: Date;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date;

    @Field(() => DataAuditRun, {nullable:false})
    auditRun?: DataAuditRun;
}
