import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { Float } from '@nestjs/graphql';
import { DataAuditFieldClassification } from '../prisma/data-audit-field-classification.enum';

@ObjectType()
export class DataAuditSchemaFieldMinAggregate {

    @Field(() => Int, {nullable:true})
    id?: number;

    @Field(() => Int, {nullable:true})
    auditRunId?: number;

    @Field(() => String, {nullable:true})
    fieldPath?: string;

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
