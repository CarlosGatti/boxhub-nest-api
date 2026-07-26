import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { Prisma } from '@prisma/client';
import { DataAuditSchemaFieldWhereUniqueInput } from './data-audit-schema-field-where-unique.input';
import { Type } from 'class-transformer';
import { DataAuditSchemaFieldCreateInput } from './data-audit-schema-field-create.input';
import { DataAuditSchemaFieldUpdateInput } from './data-audit-schema-field-update.input';

@ArgsType()
export class UpsertOneDataAuditSchemaFieldArgs {

    @Field(() => DataAuditSchemaFieldWhereUniqueInput, {nullable:false})
    @Type(() => DataAuditSchemaFieldWhereUniqueInput)
    where!: Prisma.AtLeast<DataAuditSchemaFieldWhereUniqueInput, 'id' | 'auditRunId_fieldPath'>;

    @Field(() => DataAuditSchemaFieldCreateInput, {nullable:false})
    @Type(() => DataAuditSchemaFieldCreateInput)
    create!: DataAuditSchemaFieldCreateInput;

    @Field(() => DataAuditSchemaFieldUpdateInput, {nullable:false})
    @Type(() => DataAuditSchemaFieldUpdateInput)
    update!: DataAuditSchemaFieldUpdateInput;
}
