import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DataAuditSchemaFieldWhereUniqueInput } from './data-audit-schema-field-where-unique.input';
import { Type } from 'class-transformer';
import { DataAuditSchemaFieldCreateWithoutAuditRunInput } from './data-audit-schema-field-create-without-audit-run.input';

@InputType()
export class DataAuditSchemaFieldCreateOrConnectWithoutAuditRunInput {

    @Field(() => DataAuditSchemaFieldWhereUniqueInput, {nullable:false})
    @Type(() => DataAuditSchemaFieldWhereUniqueInput)
    where!: Prisma.AtLeast<DataAuditSchemaFieldWhereUniqueInput, 'id' | 'auditRunId_fieldPath'>;

    @Field(() => DataAuditSchemaFieldCreateWithoutAuditRunInput, {nullable:false})
    @Type(() => DataAuditSchemaFieldCreateWithoutAuditRunInput)
    create!: DataAuditSchemaFieldCreateWithoutAuditRunInput;
}
