import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { GraphQLJSON } from 'graphql-type-json';
import { Float } from '@nestjs/graphql';
import { DataAuditFieldClassification } from '../prisma/data-audit-field-classification.enum';

@InputType()
export class DataAuditSchemaFieldUncheckedCreateInput {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => Int, {nullable:false})
    auditRunId!: number;

    @Field(() => String, {nullable:false})
    fieldPath!: string;

    @Field(() => GraphQLJSON, {nullable:false})
    detectedTypes!: any;

    @Field(() => Int, {nullable:true})
    occurrenceCount?: number;

    @Field(() => Float, {nullable:true})
    profileCoverage?: number;

    @Field(() => DataAuditFieldClassification, {nullable:true})
    classification?: keyof typeof DataAuditFieldClassification;

    @Field(() => Boolean, {nullable:true})
    expectedPublic?: boolean;

    @Field(() => Boolean, {nullable:true})
    academyUseful?: boolean;

    @Field(() => String, {nullable:true})
    sampleValueMasked?: string;

    @Field(() => String, {nullable:true})
    notes?: string;

    @Field(() => Date, {nullable:true})
    createdAt?: Date | string;

    @Field(() => Date, {nullable:true})
    updatedAt?: Date | string;
}
